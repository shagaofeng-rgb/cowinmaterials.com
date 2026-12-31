import Directory, { generateMetadata as metadataForPage } from "../paged/news/view";

export const revalidate = 1800;
// The page parameter continues through the original request-time renderer.
export function generateMetadata() {
  return metadataForPage({ searchParams: Promise.resolve({}) });
}

export default function Index() {
  return Directory({ searchParams: Promise.resolve({}) });
}
