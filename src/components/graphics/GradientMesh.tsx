import styles from "./GradientMesh.module.css";

export type MeshTone = "maroon" | "gold" | "teal" | "rose";

type GradientMeshProps = {
  /** Which token colour tints the mesh. "teal" and "rose" use the Zone 3 accent colours. */
  tone?: MeshTone;
  className?: string;
};

/**
 * Soft layered radial gradients for section backgrounds. No images. Fills its parent (give the
 * parent position: relative) and sits behind the content.
 */
export function GradientMesh({ tone = "maroon", className }: GradientMeshProps) {
  return (
    <div className={`${styles.mesh} ${className ?? ""}`} data-tone={tone} aria-hidden="true" />
  );
}
