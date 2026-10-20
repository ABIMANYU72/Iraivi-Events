import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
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

export function Button(props: ButtonProps) {
  const { variant = "primary", className, fullWidth, arrow, children, ...rest } = props;
  const classes = cx(styles.button, styles[variant], fullWidth && styles.full, className);
  // The light sweep across primary buttons runs once, the first time one scrolls into view
  const sweep = variant === "primary" ? { "data-sweep": "" } : {};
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
