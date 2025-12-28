export function generateRegistryEntry(category, name, blockInfo, exportName) {
  return {
    label: `'${category}.${name}'`,
    object: `{
    id: '${category}.${name}',
    category: '${category}',
    name: '${name}',
    component: ${category}.${exportName}.element,
    schema: ${category}.${exportName}.schema,
  }`,
  };
}
