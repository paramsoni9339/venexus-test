import type { CollectionConfig } from "payload";
import { isAdminOrSelf } from "../access/isAdminOrSelf";

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    read: () => true,
    create: () => true,
    update: () => true,
    delete: isAdminOrSelf,
  },
  admin: {
    useAsTitle: "alt",
    group: "Media",
    enableRichTextRelationship: true,
    defaultColumns: ["alt"],
  },
  fields: [
    {
      label: "Title",
      name: "alt",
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
          admin: {
            description:
              "Leave a name for who or what created or captured this image.",
          },
        },
        {
          name: "creatorType",
          type: "select",
          options: [
            { value: "Person", label: "Person" },
            { value: "Organization", label: "Organization" },
          ],
          admin: {
            description:
              "Choose if the creator is an organization or a person.",
          },
        },
        {
          name: "creatorLink",
          type: "text",
          admin: {
            description: `Link to the creator's website`,
          },
        },
      ],
    },
  ],
  upload: {
    displayPreview: true,
    adminThumbnail: "thumbnail",
    focalPoint: true,
    formatOptions: {
      format: "webp",
    },
    mimeTypes: [
      "image/png",
      "image/jpg",
      "image/jpeg",
      "image/gif",
      "image/webp",
      "image/svg+xml",
    ],
    imageSizes: [
      {
        name: "thumbnail",
        width: 1280,
        height: 720,
      },
      {
        name: "square",
        width: 1000,
        height: 1000,
      },
    ],
  },
};
