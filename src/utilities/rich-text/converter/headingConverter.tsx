import { JSXConverters } from '@payloadcms/richtext-lexical/react';
import { SerializedHeadingNode, SerializedListNode } from '@payloadcms/richtext-lexical';

export const headingConverter: JSXConverters<SerializedHeadingNode | SerializedListNode> = {
  heading: ({ node, nodesToJSX }) => {
    if (node.tag === 'h1') {
      const text = nodesToJSX({ nodes: node.children });

      const id = text.join("").toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
      return <h1 id={id}>{text}</h1>;
    } else {
      const text = nodesToJSX({ nodes: node.children }).join("");
      const Tag = node.tag;
      return <Tag>{text}</Tag>;
    }
  }, // <-- Missing comma added here

  list: ({ node, nodesToJSX }) => {
    if (node.listType === 'bullet') {
      return (
        <ul>
          {node.children.map((child, index) => (
            <li key={index}>
              <i></i> {/* Custom Icon */}
              {nodesToJSX({ nodes: (child as SerializedHeadingNode | SerializedListNode).children })}
            </li>
          ))}
        </ul>
      );
    }

    return <ol>{nodesToJSX({ nodes: node.children })}</ol>; // Default for ordered lists
  },
};
