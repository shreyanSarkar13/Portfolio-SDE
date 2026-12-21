import createMDX from "@next/mdx";

const withMDX = createMDX();
export default withMDX({
  devIndicators: false,
  pageExtensions: ["js", "jsx", "ts", "tsx", "mdx"],
});
