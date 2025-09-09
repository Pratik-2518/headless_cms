import axios from 'axios';
import { Key, ReactElement, JSXElementConstructor, ReactNode, ReactPortal } from 'react';

export const revalidate = 10; // ISR in seconds

async function getPosts() {
  const res = await axios.get('http://localhost/headless/wp-json/wp/v2/posts');
  return res.data;
}

export default async function Home() {
  const posts = await getPosts();

  return (
    <div>
      <h1>Headless CMS Blog</h1>
      {posts.map((post: { id: Key | null | undefined; title: { rendered: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; }; content: { rendered: any; }; }) => (
        <div key={post.id}>
          <h2>{post.title.rendered}</h2>
          <div dangerouslySetInnerHTML={{ __html: post.content.rendered }} />
        </div>
      ))}
    </div>
  );
}
