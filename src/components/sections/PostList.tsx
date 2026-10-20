import { PostCard, type PostCardData } from "./PostCard";
import styles from "./PostList.module.css";

type PostListProps = {
  posts: PostCardData[];
  /** Show the first (newest) post large, above the grid */
  featuredFirst?: boolean;
};

export function PostList({ posts, featuredFirst = false }: PostListProps) {
  if (posts.length === 0) return null;
  const [first, ...rest] = posts;
  const featured = featuredFirst && first ? first : undefined;
  const grid = featured ? rest : posts;
  return (
    <>
      {featured ? (
        <div className={styles.featured} data-section="blog-featured">
          <PostCard {...featured} featured />
        </div>
      ) : null}
      {grid.length > 0 ? (
        <ul className={styles.grid}>
          {grid.map((post) => (
            <li key={post.href}>
              <PostCard {...post} />
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}
