import {
  defaultEditorFeatures,
  lexicalEditor,
  FixedToolbarFeature,
} from "@payloadcms/richtext-lexical";
import type { CollectionConfig } from "payload";
import { isAdminOrSelf } from "../access/isAdminOrSelf";

export const Articles: CollectionConfig = {
  slug: "articles",
  admin: {
    group: "Posts",
    useAsTitle: "title",
    defaultColumns: ["title", "author", "category", "status", "publishedAt"],
    pagination: {
      defaultLimit: 10,
      limits: [10, 20, 50],
    },
  },
  access: {
    read: () => true,
    update: () => true,
    create: isAdminOrSelf,
    delete: isAdminOrSelf,
  },
  defaultSort: ["publishedAt"],
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      label: "Article Title",
      localized: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      label: "Slug (Auto-generated)",
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "content",
      type: "richText",
      editor: lexicalEditor({
        features: () => [...defaultEditorFeatures, FixedToolbarFeature()],
      }),
      label: "Article Content",
    },
    {
      name: "excerpt",
      type: "textarea",
      label: "Short Summary",
      required: true,
      localized: true,
      maxLength: 110,
      minLength: 80,
    },
    {
      name: "featuredImage",
      type: "upload",
      relationTo: "blog-media",
      label: "Featured Image",
      required: true,
    },
    {
      name: "category",
      type: "relationship",
      relationTo: "categories",
      required: true,
      label: "Category",
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "tags",
      type: "relationship",
      relationTo: "tags",
      hasMany: true,
      label: "Tags",
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "author",
      type: "relationship",
      relationTo: "users",
      required: true,
      label: "Author",
      admin: {
        position: "sidebar",
        description: "Select the author by username",
      },
      filterOptions: ({ data, relationTo }) => {
        if (relationTo === "users" && data?.username) {
          return {
            username: {
              contains: data.username.toLowerCase(),
            },
          };
        }
        return true;
      },
    },
    {
      name: "status",
      type: "select",
      options: [
        { label: "Draft", value: "draft" },
        { label: "Published", value: "published" },
        { label: "Archived", value: "archived" },
      ],
      defaultValue: "draft",
      label: "Article Status",
    },
    {
      name: "publishedAt",
      type: "date",
      label: "Publication Date",
      admin: {
        position: "sidebar",
      },
      required: true,
    },
  ],
  hooks: {
    beforeChange: [
      async ({ data, operation }) => {
        if (operation === "create" || operation === "update") {
          if (!data.slug && data.title) {
            data.slug = data.title
              .toLowerCase()
              .trim()
              .replace(/\s+/g, "-") // Replace spaces with dashes
              .replace(/[^\w-]+/g, ""); // Remove special characters
          }
        }
        return data;
      },
    ],
  },
};
