# Bubble Lens · 내 선택이 바꾸는 추천

가상 카드 10장을 차례로 고르고 같은 후보에서 선택 기록을 반영하기 전후의 추천을 비교합니다. [교사용 수업안과 예상 결과](docs/classroom.ko.md)를 참고하세요.

## 로컬 실행과 검증

Node.js 20 이상에서 아래 명령을 실행합니다. 시작 화면 경로는 `/`입니다.

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 5173
```

```sh
npm test
npm run typecheck
npm run lint
npm run build
npx playwright install chromium
npm run test:browser
```

이미 Chromium이 있으면 설치 단계 대신 `CHROMIUM_PATH=/usr/bin/chromium npm run test:browser`처럼 실행 파일을 지정할 수 있습니다. 브라우저 검사는 배포용 빌드를 새로 만들어 임시 로컬 서버에서 두 화면 크기로 실행합니다. 시드 재현, 선택에 따른 추천 변화, 결과 이미지 다운로드, 재시작을 확인합니다.

## Lovable project

## Project info

**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
