interface BlogPostProps {
  params: Promise<{ blogId: string }>;
}


export default async function Blog({ params }: BlogPostProps) {
    const resolvedParams = await params;
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${resolvedParams.blogId}`);
    const post = await res.json();
  return (
    <div>
      <h1 className="text-3xl font-bold text-center pt-3">Blog Post ID: {resolvedParams.blogId}</h1>
      <h2 className="text-2xl font-semibold text-center pt-3">{post.title}</h2>
      <p className="text-lg text-center pt-3">{post.body}</p>
    </div>
  );
}