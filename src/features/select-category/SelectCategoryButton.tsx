'use client';

import React from 'react';
import { Category } from '@/entities/category';

export interface SelectCategoryButtonProps {
  category: Category;
  selectedCategory: string;
  onCategorySelect: (slug: string) => void;
  onClose?: () => void;
}

function SelectCategoryButton({
  category,
  selectedCategory,
  onCategorySelect,
  onClose,
}: {
  category: Category;
  selectedCategory: string;
  onCategorySelect: (slug: string) => void;
  onClose?: () => void;
}) {
  return (
    <button
      key={category.slug}
      onClick={() => {
        onCategorySelect?.(category.slug);
        onClose?.();
      }}
      className={`w-full flex gap-3 px-3 py-2 rounded-md text-sm text-left hover:bg-accent transition-colors capitalize ${
        category.slug === selectedCategory ? 'bg-black/80 text-white hover:bg-black/60' : ''
      }`}
    >
      {category.name}
    </button>
  );
}

export default SelectCategoryButton;
