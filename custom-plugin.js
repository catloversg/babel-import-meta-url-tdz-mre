export default function customPlugin({ template }) {
  // Exact AST replacement used by babel-plugin-transform-import-meta
  const replacement = template.expression("require('url').pathToFileURL(__filename).toString()");

  return {
    visitor: {
      MemberExpression(path) {
        if (
          path.node.object.type === "MetaProperty" &&
          path.node.object.meta.name === "import" &&
          path.node.object.property.name === "meta" &&
          path.node.property.name === "url"
        ) {
          path.replaceWith(replacement());
        }
      },
      Program: {
        exit(path) {
          console.log("--- TRANSFORMED OUTPUT ---\n" + path.toString());
        },
      },
    },
  };
}
