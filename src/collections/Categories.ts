import type { CollectionConfig } from 'payload';
import { isAdmin } from '../access/isAdmin';

export const Categories: CollectionConfig = {
  slug: 'categories',
  access: {
    create: isAdmin,
    read: () => true,
    update: isAdmin,
    delete: isAdmin,
  },
  admin: {
    useAsTitle: 'name',
    group: 'Meta',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      unique: true,
      label: 'Category Name',
    },
    {
      name: 'relatedArticles',
      type: 'join',
      collection: 'articles',
      on: 'category',  // Matches the "category" field in Articles
    },
  ],
};
