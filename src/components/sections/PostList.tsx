import { Stagger } from "@/components/motion/Stagger";
import { PostCard, type PostCardData } from "./PostCard";
import styles from "./PostList.module.css";

type PostListProps = {
  posts: PostCardData[];
  /** Show the first (newest) post large, above the grid */
  featuredFirst?: boolean;
  /** Zone 1: rich cards, with the grid cards appearing one after another */
  rich?: boolean;
  /** Zone 3: leaf sprigs in the card headers instead of lotuses */
  mark?: "lotus" | "sprig";
  /** Section IDs from docs/Content.md for the featured post and the list, where the page has them */
  sections?: { featured?: string; list?: string };
};

export function PostList({
  posts,
  featuredFirst = false,
  rich = false,
  mark = "lotus",
  sections,
}: PostListProps) {
  if (posts.length === 0) return null;
  const [first, ...rest] = posts;
  const featured = featuredFirst && first ? first : undefined;
  const grid = featured ? rest : posts;
  return (
    <>
      {featured ? (
        <div className={styles.featured} data-section={sections?.featured ?? "blog-featured"}>
          <PostCard {...featured} featured rich={rich} mark={mark} />
        </div>
      ) : null}
      {grid.length > 0 ? (
        rich ? (
          <div data-section={sections?.list}>
            <Stagger as="ul" itemAs="li" step={120} className={styles.grid}>
              {grid.map((post) => (
                <PostCard key={post.href} {...post} rich mark={mark} />
              ))}
            </Stagger>
          </div>
        ) : (
          <ul className={styles.grid} data-section={sections?.list}>
            {grid.map((post) => (
              <li key={post.href}>
                <PostCard {...post} />
              </li>
            ))}
          </ul>
        )
      ) : null}
    </>
  );
}
