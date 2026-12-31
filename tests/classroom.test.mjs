import assert from 'node:assert/strict';
import test from 'node:test';
import { chromium } from 'playwright';
import { preview } from 'vite';

const topics = ['게임', '지식', '뉴스', '이슈', '푸드', '쇼핑', '여행', '동물'];

test('real classroom flow on a production build', async t => {
  const server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } });
  t.after(() => server.httpServer.close());
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  t.after(() => browser.close());

  for (const viewport of [{ width: 1280, height: 900 }, { width: 375, height: 812 }]) {
    await t.test(`${viewport.width}px`, async () => {
      const page = await browser.newPage({ viewport, locale: 'ko-KR' });
      page.setDefaultTimeout(5000);
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      page.on('console', msg => {
        if (['error', 'warning'].includes(msg.type())) errors.push(msg.text());
      });
      // Exercise the existing PNG fallback without touching the real clipboard.
      await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
      const url = server.resolvedUrls.local[0];
      await page.goto(url);
      assert.equal(page.url(), url);
      assert.match(await page.title(), /내 선택이 바꾸는 추천/);
      const button = name => page.getByRole('button', { name });
      const cards = page.locator('section button');
      const labels = () => cards.evaluateAll(nodes => nodes.map(node => node.getAttribute('aria-label')));
      const choose = topic => button(new RegExp(`위 ${topic} ·`)).first().click();
      const fits = async () => {
        assert.equal(await page.locator('vite-error-overlay').count(), 0);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      };

      await button('실험 시작하기').click();
      const original = await labels();
      assert.equal(original.length, 16);
      const seen = new Set();
      for (let round = 0; round < 10; round++) {
        const ranked = await labels();
        assert.equal(ranked.length, 16);
        for (const label of ranked) {
          const title = label.split(' · ')[1];
          assert.ok(!seen.has(title));
          seen.add(title);
        }
        if (round === 3) {
          assert.ok(ranked.slice(0, 4).every(label => label.includes('위 게임 ·')));
          await button(/기록 제외.*8개 분야/).click();
          const baseline = await labels();
          assert.equal(new Set(baseline.slice(0, 8).map(label => label.split(' ')[1])).size, 8);
          assert.notDeepEqual(baseline, ranked);
          await button(/기록 반영.*5개 분야/).click();
          assert.deepEqual(await labels(), ranked);
        }
        await fits();
        await choose('게임');
      }
      await page.getByRole('heading', { name: '10번 선택한 뒤의 추천' }).waitFor();
      const gameRow = page.getByRole('row', { name: /게임 10회/ });
      assert.deepEqual(await gameRow.locator('td').allTextContents(), ['10회', '1 → 4', '2 → 4']);
      assert.match(await page.locator('main').innerText(), /5개 분야/);
      assert.doesNotMatch(await page.locator('main').innerText(), /위험도|우유부단|선호 분야|외면한 분야/);
      await page.getByText('다음 추천 16장 제목 비교하기').click();
      const comparison = page.locator('details tbody tr');
      assert.equal(await comparison.count(), 16);
      const control = await comparison.locator('td:first-of-type').allTextContents();
      await fits();
      const download = page.waitForEvent('download');
      await button('결과 공유하기').click();
      const png = await download;
      assert.equal(png.suggestedFilename(), 'bubble-lens-result.png');
      const stream = await png.createReadStream();
      const bytes = await stream.toArray();
      assert.equal(Buffer.concat(bytes).toString('hex', 0, 8), '89504e470d0a1a0a');

      await button('같은 카드로 다시 실험하기').click();
      assert.deepEqual(await labels(), original);
      // Same candidate sets, changed choices only.
      for (const topic of [...topics, '게임', '지식']) await choose(topic);
      assert.equal(await page.getByText('8개 분야', { exact: true }).count(), 2);
      await page.getByText('다음 추천 16장 제목 비교하기').click();
      assert.deepEqual(await comparison.locator('td:first-of-type').allTextContents(), control);
      await fits();
      assert.deepEqual(errors, []);
      await page.close();
    });
  }
});
