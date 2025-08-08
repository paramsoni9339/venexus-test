import { GlobalConfig } from "payload";

export const GeneralSettings: GlobalConfig = {
    slug: 'general-settings',
    fields: [
    {
        label: 'Site Title',
        name: 'sitename',
        type: 'text',
    },
    {
        label: 'Tagline',
        name: 'tagline',
        type: 'text',
    },
    {
        label: 'Logo',
        name: 'logo',
        type: 'upload',
        relationTo: 'media',
        required: true,
    }
    ],

}
