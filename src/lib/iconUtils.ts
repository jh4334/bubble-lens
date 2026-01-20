import { Sparkles, BookOpen, Gamepad2, Newspaper, Utensils, ShoppingBag, Plane, Cat, LucideIcon } from 'lucide-react';
import { Category } from '@/lib/gameData';

const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  BookOpen,
  Gamepad2,
  Newspaper,
  Utensils,
  ShoppingBag,
  Plane,
  Cat,
};

export const getCategoryIcon = (category: Category): LucideIcon => {
  return iconMap[category.iconName] || Sparkles;
};
