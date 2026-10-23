import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";
import { cx } from "@/lib/utils";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "secondary" | "whatsapp";

type CommonProps = {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
  fullWidth?: boolean;
  /** Adds an arrow that slides on hover */
  arrow?: boolean;
  /**
   * Start of this button's glow sweep within the 2-second cycle, in ms. Left out, it is a small
   * fixed offset (0 to 400ms) taken from the label, so buttons in one row never flash together.
   */
  shineDelay?: number;
};

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & { href?: undefined };

type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children" | "href"> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

function isExternalOrScheme(href: string): boolean {
  return /^(https?:|tel:|mailto:|#)/.test(href);
}

/** A fixed offset of 0, 100, 200, 300 or 400ms from the text, the same on the server and the client. */
function shineOffset(seed: string): number {
  let hash = 0;
  for (const char of seed) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return (hash % 5) * 100;
}

/**
 * The shared button. Every button gets the automatic glow sweep (`.btn-shine`, src/styles/motion.css)
 * unless it has `data-no-shine`.
 */
export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    className,
    fullWidth,
    arrow,
    children,
    shineDelay,
    "data-no-shine": noShine,
    style: callerStyle,
    ...rest
  } = props as ButtonProps & { "data-no-shine"?: string | boolean };
  const shine = noShine === undefined || noShine === false;
  const classes = cx(
    styles.button,
    styles[variant],
    shine && "btn-shine",
    fullWidth && styles.full,
    className,
  );
  const offset =
    shineDelay ??
    shineOffset(
      `${typeof children === "string" ? children : ""}${"href" in rest ? String(rest.href) : ""}`,
    );
  // The offset joins any style the caller passes
  const sweep = {
    style: { "--shine-delay": `${offset}ms`, ...callerStyle } as CSSProperties,
  };
  const content = (
    <>
      {variant === "whatsapp" ? (
        <MessageCircle aria-hidden="true" size={18} className={styles.icon} />
      ) : null}
      {children}
      {arrow ? <ArrowRight aria-hidden="true" size={18} className={styles.arrow} /> : null}
    </>
  );

  if (rest.href !== undefined) {
    const { href, ...anchorProps } = rest as Omit<ButtonAsLink, keyof CommonProps>;
    if (isExternalOrScheme(href)) {
      const external = href.startsWith("http");
      return (
        <a
          href={href}
          className={classes}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          {...sweep}
          {...anchorProps}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...sweep} {...anchorProps}>
        {content}
      </Link>
    );
  }

  const { href: _unused, ...buttonProps } = rest as Omit<ButtonAsButton, keyof CommonProps>;
  void _unused;
  return (
    <button type="button" className={classes} {...sweep} {...buttonProps}>
      {content}
    </button>
  );
}
