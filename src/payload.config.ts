// storage-adapter-import-placeholder
import { mongooseAdapter } from "@payloadcms/db-mongodb";
import { payloadCloudPlugin } from "@payloadcms/payload-cloud";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import path from "path";
import { buildConfig } from "payload";
import { fileURLToPath } from "url";
import sharp from "sharp";
import { seoPlugin } from "@payloadcms/plugin-seo";
import { s3Storage } from "@payloadcms/storage-s3";
import collections from "./collections";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: "users", // Use the correct slug
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: " — Venexus Global Capital",
      icons: [
        {
          rel: "icon",
          type: "image/png",
          url: "/assets/img/icon.png",
        },
      ],
      openGraph: {
        siteName: "Venexus Global Capital",
        title: "Venexus Global Capital",
        description:
          "Venexus Global Capital is a leading financial services provider in India.",
      },
    },
  },
  collections,
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: mongooseAdapter({
    // Add timeout options to the connection string
    url: (process.env.DATABASE_URI ? `${process.env.DATABASE_URI}?serverSelectionTimeoutMS=1000&connectTimeoutMS=1000` : ""),
  }),
  sharp,
  plugins: [
    payloadCloudPlugin(),
    seoPlugin({
      collections: ["articles"], // Ensure correct collection name
      uploadsCollection: "media",
      generateTitle: ({ doc }) => `Venexus — ${doc.title}`,
      generateDescription: ({ doc }) => doc.excerpt || "",
    }),
    s3Storage({
      collections: {
        media: true,
        "blog-media": true,
        "employee-media": true,
      },
      bucket: process.env.S3_BUCKET_NAME || "",
      config: {
        region: process.env.S3_REGION || "",
        endpoint: `https://${process.env.S3_ACCOUNT_ID}.r2.cloudflarestorage.com`,
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY || "",
          secretAccessKey: process.env.S3_SECRET || "",
        },
      },
    }),
  ],
});
