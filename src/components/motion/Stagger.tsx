import { Children, type ElementType, type ReactNode } from "react";
import { motionLimits } from "@/config/motion";
import { Reveal, type RevealDirection } from "./Reveal";

type StaggerProps = {
  children: ReactNode;
  /** Milliseconds between one child and the next (default 70, the --stagger token) */
  step?: number;
  direction?: RevealDirection;
  distance?: number;
  /** The wrapper element, for example "ul" */
  as?: ElementType;
  /** The element around each child, for example "li" when the wrapper is a list */
  itemAs?: ElementType;
  className?: string;
  itemClassName?: string;
};

/** Reveals its children one after another instead of all at once. */
export function Stagger({
  children,
  step = motionLimits.staggerMs,
  direction,
  distance,
  as: Wrapper = "div",
  itemAs,
  className,
  itemClassName,
}: StaggerProps) {
  return (
    <Wrapper className={className}>
      {Children.toArray(children).map((child, index) => (
        <Reveal
          // toArray gives every child a stable key
          key={typeof child === "object" && "key" in child ? (child.key ?? index) : index}
          as={itemAs}
          delay={index * step}
          direction={direction}
          distance={distance}
          className={itemClassName}
        >
          {child}
        </Reveal>
      ))}
    </Wrapper>
  );
}
