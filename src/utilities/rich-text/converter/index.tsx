
  import { DefaultNodeTypes, SerializedBlockNode } from '@payloadcms/richtext-lexical'
  import { JSXConvertersFunction } from '@payloadcms/richtext-lexical/react'
//   import { internalDocToHref } from '@/components/rich-text/converter/internalLink'
  import { headingConverter } from '@/utilities/rich-text/converter/headingConverter'
  import { imageConverter } from '@/utilities/rich-text/converter/imageConverter'
  
  type NodeTypes = DefaultNodeTypes | SerializedBlockNode
  
  
  export const jsxConverter: JSXConvertersFunction<NodeTypes> = ({defaultConverters}) => ({
    ...defaultConverters,
    // ...LinkJSXConverter({internalDocToHref}),
    ...headingConverter,
    ...imageConverter,
  })