import { z } from 'zod';
import { asides } from '../elements/asides';
import { articles } from '../elements/articles';

export type PayloadUnion = z.infer<typeof asides.unstyled.schema>
  | z.infer<typeof articles.unstyled.schema>;

export type SchemaUnion = typeof asides.unstyled.schema
 | typeof articles.unstyled.schema;

export type ComponentTypeUnion = React.ComponentType<PayloadUnion>;


export type BlockDefinition = {
  id: string;
  category: string;
  name: string;
  component: ComponentTypeUnion;
  schema: SchemaUnion;
};

export type BlockMap = Map<string, BlockDefinition>;

export type Registry = {
  blocks: BlockMap;
  getBlock: (id: string) => BlockDefinition | undefined;
  listBlocks: () => BlockDefinition[];
};

const blocks: BlockMap = new Map();
blocks.set('asides.unstyled', {
    id: 'asides.unstyled',
    category: 'asides',
    name: 'unstyled',
    component: asides.unstyled.element,
    schema: asides.unstyled.schema,
  });
blocks.set('articles.unstyled', {
    id: 'articles.unstyled',
    category: 'articles',
    name: 'unstyled',
    component: articles.unstyled.element,
    schema: articles.unstyled.schema,
  });

export const registry: Registry = {
  blocks,
  getBlock: (id) => blocks.get(id),
  listBlocks: () => Array.from(blocks.values()),
};