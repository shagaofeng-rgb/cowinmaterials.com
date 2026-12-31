import Directory, { generateMetadata as metadataForPage } from "../paged/products/view";

// The page parameter continues through the original request-time renderer.
export function generateMetadata() {
  return metadataForPage({ searchParams: Promise.resolve({}) });
}

export default function Index() {
  return Directory({ searchParams: Promise.resolve({}) });
}
