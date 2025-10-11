import { BlogDetailPage } from "@/components/blog/BlogDetailPage";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <BlogDetailPage id={id} />;
}
