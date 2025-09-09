// src/app/page.tsx
import axios from "axios";
import { Key, ReactElement, JSXElementConstructor, ReactNode, ReactPortal } from 'react';

export const revalidate = 10; // ISR every 10 seconds

// TypeScript types for WordPress + ACF
type Post = {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  acf?: {
    [key: string]: string | number | boolean | null; // Customize based on your ACF fields
  };
};

// Fetch posts from WordPress
async function getPosts(): Promise<Post[]> {
  const res = await axios.get<Post[]>(
    "http://localhost/headless/wp-json/wp/v2/posts?_embed" // Add _embed to get featured images if needed
  );
  return res.data;
}

export default async function Home() {
  const posts: Post[] = await getPosts();

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1 style={{ marginBottom: "1.5rem" }}>Headless CMS Blog</h1>

      {posts.length === 0 && <p>No posts found.</p>}

      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "1rem",
            marginBottom: "1rem",
          }}
        >
          <h2>{post.title.rendered}</h2>
          <div
            dangerouslySetInnerHTML={{ __html: post.content.rendered }}
            style={{ marginTop: "0.5rem" }}
          />

          {/* Example: display an ACF field */}
          {post.acf && post.acf.subtitle && (
            <p style={{ fontStyle: "italic", marginTop: "0.5rem" }}>
              {post.acf.subtitle}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
