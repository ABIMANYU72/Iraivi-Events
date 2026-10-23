"use client";

import { MessageCircle, Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type CSSProperties } from "react";
import styles from "./StickyCallBar.module.css";

type StickyCallBarProps = {
  callLabel: string;
  callHref: string;
  whatsappLabel: string;
  whatsappHref: string;
};

const SHOW_AFTER = 400;

/**
 * Mobile-only bar with two pill buttons. It slides up after 400px of scrolling and slides away
 * again while an enquiry form is on screen, so it never covers the form. While hidden it is inert
 * (not focusable, not announced). CSS hides it from 48rem up.
 */
export function StickyCallBar(props: StickyCallBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const bar = ref.current;
    if (!bar) return;
    let scrolled = window.scrollY > SHOW_AFTER;
    const formsInView = new Set<Element>();
    const apply = () => {
      const visible = scrolled && formsInView.size === 0;
      bar.dataset.state = visible ? "shown" : "hidden";
      bar.toggleAttribute("inert", !visible);
    };

    const onScroll = () => {
      const next = window.scrollY > SHOW_AFTER;
      if (next !== scrolled) {
        scrolled = next;
        apply();
      }
    };

    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) formsInView.add(entry.target);
          else formsInView.delete(entry.target);
        }
        apply();
      });
      document.querySelectorAll("form, #enquiry").forEach((node) => observer?.observe(node));
    }

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, [pathname]);

  return (
    <div
      ref={ref}
      className={styles.bar}
      data-testid="sticky-call-bar"
      data-state="hidden"
      data-print="hide"
      inert
    >
      <a
        className={`btn-shine ${styles.action} ${styles.call}`}
        style={{ "--shine-delay": "0ms" } as CSSProperties}
        href={props.callHref}
      >
        <Phone aria-hidden="true" size={20} />
        {props.callLabel}
      </a>
      <a
        className={`btn-shine ${styles.action} ${styles.whatsapp}`}
        style={{ "--shine-delay": "300ms" } as CSSProperties}
        href={props.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle aria-hidden="true" size={20} />
        {props.whatsappLabel}
      </a>
    </div>
  );
}
