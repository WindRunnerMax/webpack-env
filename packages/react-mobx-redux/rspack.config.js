const path = require("path");
const { default: HtmlPlugin } = require("@rspack/plugin-html");

/**
 * @type {import('@rspack/cli').Configuration}
 */
module.exports = {
  context: __dirname,
  entry: {
    index: "./src/index.tsx",
  },
  output: {
    path: path.resolve(__dirname, "build"),
  },
  plugins: [
    new HtmlPlugin({
      template: "./public/index.html",
    }),
  ],
  resolve: {
    extensions: [".ts", ".tsx", ".js", ".jsx", ".json"],
  },
  builtins: {
    define: {
      "process.env.NODE_ENV": JSON.stringify(process.env.NODE_ENV),
    },
  },
  module: {
    rules: [
      { test: /\.svg$/, type: "asset" },
      { test: /\.css$/, type: "css" },
    ],
  },
};
