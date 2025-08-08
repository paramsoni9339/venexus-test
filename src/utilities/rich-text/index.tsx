import { RichText as RichTextConverter } from "@payloadcms/richtext-lexical/react";
import { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import React from "react";
import { jsxConverter } from "./converter";

type props = {
  data: SerializedEditorState;
} & React.HTMLAttributes<HTMLDivElement>;

export function RichText(props: props) {
  const { className, ...rest } = props;

  return <RichTextConverter {...rest} className={className} converters={jsxConverter} />;
}
