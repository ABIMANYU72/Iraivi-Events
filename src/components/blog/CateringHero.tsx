"use client";

import Link from "next/link";
import { useState } from "react";
import { GopuramSkyline } from "@/components/graphics/GopuramSkyline";
import { MarigoldPetals } from "@/components/graphics/MarigoldPetals";
import type { CateringPlan } from "./CateringGuide";
import base from "./CompareHero.module.css";
import styles from "./CateringHero.module.css";

type CateringHeroProps = {
  title: string;
  lead?: string;
  backHref: string;
  backLabel: string;
  meta: string;
  dateTime: string;
  dateLabel: string;
  plans: CateringPlan[];
};

/** Header with three tabs (20 / 50 / 100 guests). Each tab shows the plan on a banana-leaf menu card. */
export function CateringHero({
  title,
  lead,
  backHref,
  backLabel,
  meta,
  dateTime,
  dateLabel,
  plans,
}: CateringHeroProps) {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return (
    <section className={base.hero} aria-labelledby="post-title">
      <MarigoldPetals />
      <div className={base.inner}>
        <Link href={backHref} className={base.back}>
          <span className={base.arrow} aria-hidden="true">
            ←
          </span>
          {backLabel}
        </Link>
        <h1 id="post-title" className={base.title}>
          {title}
        </h1>
        {lead ? <p className={base.lead}>{lead}</p> : null}
        <p className={base.meta}>
          {meta}
          <span aria-hidden="true"> · </span>
          <time dateTime={dateTime}>{dateLabel}</time>
        </p>

        <div className={styles.tabs} role="tablist" aria-label="Guest count">
          {plans.map((item, index) => (
            <button
              key={item.count}
              type="button"
              role="tab"
              id={`plan-tab-${index}`}
              aria-selected={index === active}
              aria-controls="plan-panel"
              className={styles.tab}
              onClick={() => setActive(index)}
            >
              <span className={styles.count}>{item.count.replace(/\s*guests?/i, "")}</span>
              <span className={styles.unit}>guests</span>
            </button>
          ))}
        </div>

        {plan ? (
          <div
            id="plan-panel"
            role="tabpanel"
            aria-labelledby={`plan-tab-${active}`}
            className={styles.panel}
            key={plan.count}
          >
            <p className={styles.tagline}>{plan.tagline}</p>
            <div className={styles.menuRow}>
              {plan.meals.map((meal) => (
                <article key={meal.label} className={styles.leaf}>
                  <h2>{meal.label}</h2>
                  <ul>
                    {meal.items.map((dish) => (
                      <li key={dish}>{dish}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <div className={styles.facts}>
              <div>
                <h3>Staff and serving</h3>
                <ul>
                  {plan.staff.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>When to start</h3>
                <p>{plan.timing}</p>
              </div>
            </div>
            <p className={styles.caveat}>
              Sample planning menu and initial staffing estimate. The caterer confirms the final
              team and quantities.
            </p>
          </div>
        ) : null}
      </div>
      <div className={base.skyline} aria-hidden="true">
        <GopuramSkyline layer={2} />
      </div>
    </section>
  );
}
