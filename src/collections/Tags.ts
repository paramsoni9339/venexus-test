import { isAdminOrSelf } from '@/access/isAdminOrSelf';
import type { CollectionConfig } from 'payload';


export const Tags: CollectionConfig = {
  access: {
    create: () => true,
    read: () => true,
    update: () => true,
    delete: isAdminOrSelf,
  },
  slug: 'tags',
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
      label: 'Tag Name',
    },
  ],
};
