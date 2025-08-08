// src/collections/BlogMedia.ts
import type { CollectionConfig } from "payload";

export const BlogMedia: CollectionConfig = {
  slug: "blog-media",
  labels: {
    singular: "Blog Image",
    plural: "Blog Images",
  },
  access: {
    read: () => true,
    create: () => true,
    update: () => true,
    delete: () => true,
  },
  admin: {
    useAsTitle: "alt",
    group: "Media",
    defaultColumns: ["alt", "updatedAt"],
  },
  fields: [
    {
      name: "alt",
      label: "Alt Text",
      type: "text",
      required: true,
    },
    {
      name: "credit",
      type: "group",
      fields: [
        {
          name: "creator",
          type: "text",
          label: "Creator",
        },
        {
          name: "creatorType",
          type: "select",
          options: [
            { label: "Person", value: "person" },
            { label: "Organization", value: "organization" },
          ],
          label: "Creator Type",
        },
        {
          name: "creatorLink",
          type: "text",
          label: "Creator Link",
        },
      ],
    },
  ],
  upload: {
    adminThumbnail: "thumbnail",
    staticDir: "media/blog",
    disableLocalStorage: false,
    focalPoint: true,
    imageSizes: [
      {
        name: "landscape",
        width: 1280,
        height: 720,
        formatOptions: {
          format: "webp",
        },
      },
      {
        name: "thumbnail",
        width: 640,
        height: 360,
        formatOptions: {
          format: "webp",
        },
      },
    ],
    mimeTypes: ["image/*"],
  },
};
