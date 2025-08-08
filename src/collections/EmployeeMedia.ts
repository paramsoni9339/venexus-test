// src/collections/EmployeeMedia.ts
import { isAdmin } from "@/access/isAdmin";
import type { CollectionConfig } from "payload";

export const EmployeeMedia: CollectionConfig = {
  slug: "employee-media",
  labels: {
    singular: "Employee Profile",
    plural: "Employee Profiles",
  },
  access: {
    read: () => true,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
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
      name: "employeeId",
      type: "text",
      label: "Employee ID",
      required: true,
      unique: true,
    },
  ],
  upload: {
    staticDir: "media/employees",
    disableLocalStorage: false,
    imageSizes: [
      {
        name: "square",
        width: 1000,
        height: 1000,
        formatOptions: {
          format: "webp",
        },
      },
      {
        name: "thumbnail",
        width: 200,
        height: 200,
        formatOptions: {
          format: "webp",
        },
      },
    ],
    mimeTypes: ["image/*"],
  },
};
