import { PostCard, type PostCardData } from "./PostCard";
import styles from "./PostList.module.css";

export function PostList({ posts }: { posts: PostCardData[] }) {
  if (posts.length === 0) return null;
  return (
    <ul className={styles.grid}>
      {posts.map((post) => (
        <li key={post.href}>
          <PostCard {...post} />
        </li>
      ))}
    </ul>
  );
}
