const path = require("path");
const { default: HtmlPlugin } = require("@rspack/plugin-html");

const isDev = process.env.NODE_ENV === "development";

/**
 * @type {import('@rspack/cli').Configuration}
 */
module.exports = {
  context: __dirname,
  entry: {
    index: "./src/index.ts",
  },
  output: {
    path: path.resolve(__dirname, "build"),
    filename: isDev ? "[name].js" : "[name].[contenthash].js",
  },
  plugins: [
    new HtmlPlugin({
      template: "./public/index.html",
    }),
  ],
  resolve: {
    extensions: [".ts", ".js", ".json"],
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  builtins: {
    define: {
      "process.env.NODE_ENV": JSON.stringify(process.env.NODE_ENV),
    },
  },
  module: {
    rules: [{ test: /\.css$/, type: "css" }],
  },
  devServer: {
    port: 3000,
    open: true,
  },
};
