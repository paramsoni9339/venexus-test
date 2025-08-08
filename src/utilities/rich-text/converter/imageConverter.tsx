import { JSXConverters } from '@payloadcms/richtext-lexical/react';
import { SerializedUploadNode } from '@payloadcms/richtext-lexical';
import Image from 'next/image';

export const imageConverter: JSXConverters<SerializedUploadNode> = {
  upload: ({ node }) => {
    if (!node.value || typeof node.value !== 'object' || !('url' in node.value)) return null; // Ensure there's an image URL

    const imageUrl = typeof node.value.url === 'string' ? node.value.url : '';

    return (
      <figure style={{ position: 'relative', aspectRatio: '16/9' }}>
        <Image
            src={imageUrl}
            alt={typeof node.value === 'string' ? node.value : 'Uploaded Image'}
            fill
            style={{ objectFit: 'cover', mixBlendMode: 'luminosity' }}
        />
      </figure>
    );
  },
};
