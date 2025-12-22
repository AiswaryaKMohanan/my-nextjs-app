
export default async function Blog(){

    const posts = await getPosts();
    console.log(posts);
    

    return( <main className="space-y-4 p-6">
      <h1 className="text-3xl font-bold">Blog</h1>

      <ul className="space-y-3">
        {posts.map((post: any) => (
          <li key={post.id} className="border p-4 rounded">
            <h2 className="text-xl font-semibold">{post.title}</h2>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </main>)
}

async function getPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    // 👇 This ensures SSG (static)
    cache: "force-cache",
  });

  return res.json();
}
