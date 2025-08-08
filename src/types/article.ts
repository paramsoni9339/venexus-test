import { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";

export type Media = {
  id: string;
  url: string;
  filename: string;
  alt?: string;
  thumbnailURL?: string;
  mimeType?: string;
  filesize?: number;
  width?: number;
  height?: number;
  focalX?: number;
  focalY?: number;
  sizes?: {
    thumbnail?: {
      url: string;
      width: number;
      height: number;
      mimeType: string;
      filesize: number;
      filename: string;
    };
    square?: {
      url: string;
      width: number;
      height: number;
      mimeType: string;
      filesize: number;
      filename: string;
    };
  };
  createdAt: string;
  updatedAt: string;
};

export type Article = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
  featuredImage?: Media;
  category?: Category;
  tags?: string[];
  author?: Author;
  content?: SerializedEditorState;
  status: string;
};

export type Author = {
  id: string;
  username: string;
  roles: string[];
  profile?: EmployeeRecord;
  email: string;
  createdAt: string;
  updatedAt: string;
  loginAttempts?: number;
};

export type EmployeeRecord = {
  id: string;
  title: string;
  employeeId: string;
  designation: string;
  workLocation: string;
  joiningDate: string;
  profile?: {
    filename: string;
    mimeType: string;
    filesize: number;
    width: number;
    height: number;
    focalX?: number;
    focalY?: number;
    sizes?: {
      thumbnail?: {
        url: string;
        width: number;
        height: number;
        mimeType: string;
        filesize: number;
        filename: string;
      };
      square?: {
        url: string;
        width: number;
        height: number;
        mimeType: string;
        filesize: number;
        filename: string;
      };
    };
    createdAt: string;
    updatedAt: string;
    thumbnailURL?: string;
    url: string;
  };
};

export type Category = {
  id: string;
  name: string;
};
