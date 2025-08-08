import { CollectionConfig } from 'payload';

const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  fields: [
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      options: ['admin', 'editor', 'user'],
    },
    {
      name: 'sites',
      type: 'array',
      fields: [
        {
          name: 'siteID',
          type: 'text',
        },
      ],
    },
  ],
};

export default Users;
