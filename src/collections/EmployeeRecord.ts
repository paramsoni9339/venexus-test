import type { CollectionConfig } from "payload";
import { isAdmin } from "../access/isAdmin";
import { isAdminOrSelf } from "@/access/isAdminOrSelf";

export const EmployeeRecord: CollectionConfig = {
  slug: "employee-record",
  access: {
    read: isAdminOrSelf,
    create: isAdmin,
    update: isAdminOrSelf,
    delete: isAdmin,
  },
  admin: {
    useAsTitle: "title",
    enableRichTextRelationship: true,
    defaultColumns: ["title", "employee-id", "designation", "joining-date"],
  },
  fields: [
    {
      type: "row",
      fields: [
        {
          label: "Employee Profile",
          name: "profile",
          type: "upload",
          relationTo: "employee-media",
          required: true,
          admin: {
            width: "100%",
          },
        },
        {
          label: "Employee Name",
          name: "title",
          type: "text",
          required: true,
          admin: {
            placeholder: "Enter Employee Full Name",
          },
        },
      ],
    },
    {
      label: "Employee Details",
      name: "employee-details",
      type: "group",
      fields: [
        {
          type: "row",
          fields: [
            {
              label: "Date of Birth",
              name: "date-of-birth",
              type: "date",
              required: true,
              admin: {
                width: "50%",
              },
            },
            {
              label: "Gender",
              name: "gender",
              type: "select",
              options: [
                { label: "Male", value: "male" },
                { label: "Female", value: "female" },
                { label: "Other", value: "other" },
              ],
              required: true,
            },
          ],
        },
        {
          type: "row",
          fields: [
            {
              label: "Email",
              name: "email",
              type: "email",
              required: true,
              admin: {
                width: "50%",
                placeholder: "Enter email address",
              },
            },
            {
              label: "Phone Number",
              type: "text",
              name: "phone",
              required: true,
              admin: {
                placeholder: "+1 555-123-4567",
                width: "50%",
              },
            },
          ],
        },
        {
          type: "row",
          fields: [
            {
              label: "Country",
              name: "country",
              type: "text",
              required: true,
              admin: {
                width: "50%",
                placeholder: "Enter country",
              },
            },
            {
              label: "State",
              name: "state",
              type: "text",
              required: true,
              admin: {
                width: "50%",
                placeholder: "Enter state",
              },
            },
            {
              label: "City",
              name: "city",
              type: "text",
              required: true,
              admin: {
                width: "50%",
                placeholder: "Enter city",
              },
            },
            {
              label: "Pincode",
              name: "pincode",
              type: "text",
              required: true,
              admin: {
                width: "50%",
                placeholder: "Enter pincode",
              },
            },
            {
              label: "Street Address",
              name: "address",
              type: "textarea",
              required: true,
              admin: {
                placeholder: "Enter street address",
              },
            },
          ],
        },
      ],
    },
    {
      label: "Employee ID",
      name: "employee-id",
      type: "text",
      required: true,
      admin: {
        position: "sidebar",
        placeholder: "Enter employee ID",
      },
    },
    {
      label: "Designation",
      name: "designation",
      type: "text",
      required: true,
      admin: {
        position: "sidebar",
      },
    },
    {
      label: "Work Location",
      name: "work-location",
      type: "select",
      options: [
        { label: "Office", value: "office" },
        { label: "Remote", value: "remote" },
      ],
      required: true,
      admin: {
        position: "sidebar",
      },
    },
    {
      label: "Joining Date",
      name: "joining-date",
      type: "date",
      required: true,
      admin: {
        position: "sidebar",
      },
    },
    {
      label: "More Data",
      name: "more",
      type: "group",
      fields: [
        {
          type: "row",
          fields: [
            {
              label: "Linked In",
              name: "linkedin",
              type: "text",
              admin: {
                width: "50%",
                placeholder: "Enter LinkedIn profile URL",
              },
            },
            {
              label: "Github",
              name: "github",
              type: "text",
              admin: {
                placeholder: "Enter GitHub profile URL",
              },
            },
          ],
        },
      ],
    },
  ],
};
