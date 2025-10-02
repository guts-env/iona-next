import { getCategories, Category } from '@/entities/category';
import CategoryList from './CategoryList';

interface SidebarProps {
  selectedCategory: string;
}

export default async function Sidebar({ selectedCategory }: SidebarProps) {
  let categories: Category[] = [];

  try {
    const response = await getCategories();
    categories = [
      {
        slug: 'all',
        name: 'All Categories',
        url: '/',
      },
      ...response.data,
    ];
  } catch (error) {
    console.error('Failed to fetch categories:', error);
  }

  return <CategoryList categories={categories} selectedCategory={selectedCategory} />;
}
