"use client";

import Link from "next/link";
import { useId, useState } from "react";
import styles from "./AgeFinder.module.css";

type Result = { title: string; text: string; href?: string };

const BASE = "/60th-wedding-thirukadaiyur/blog";
const SASHTI = `${BASE}/60th-marriage-thirukadaiyur-shashtiabdapoorthi-guide`;
const BHEEMA = `${BASE}/70th-marriage-thirukadaiyur-bheema-ratha-shanthi`;
const SADA = `${BASE}/80th-marriage-thirukadaiyur-sathabhishekam`;

/** Maps an age to the nearest milestone. A guide only: the priest decides the exact ceremony and date. */
export function findCeremony(age: number): Result {
  if (age < 55) {
    return {
      title: "Too early for a milestone ceremony",
      text: "The first milestone ceremonies begin around the 60th year.",
    };
  }
  if (age <= 58) {
    return {
      title: "Shashtiabdapoorthi is approaching",
      text: "It is traditionally linked to completing 60 years. A good time to start talking to your priest.",
      href: SASHTI,
    };
  }
  if (age <= 61) {
    return {
      title: "Shashtiabdapoorthi (60th)",
      text: "Commonly performed on completing 60 years and entering the 61st.",
      href: SASHTI,
    };
  }
  if (age <= 68) {
    return {
      title: "Between milestones: Bheema Ratha Shanthi (70th) is next",
      text: "Other ceremonies, such as Mrityunjaya Homam around 65, can be arranged on request.",
      href: BHEEMA,
    };
  }
  if (age <= 71) {
    return {
      title: "Bheema Ratha Shanthi (70th)",
      text: "Some traditions follow the end of 69 years, others the 70th or 71st year.",
      href: BHEEMA,
    };
  }
  if (age <= 78) {
    return {
      title: "Between milestones: Sathabhishekam (80th) is next",
      text: "Vijayaratha Shanthi around 75 can be arranged on request.",
      href: SADA,
    };
  }
  if (age <= 81) {
    return {
      title: "Sathabhishekam (80th)",
      text: "Associated with completing 80 years and Sahasra Chandra Darshan.",
      href: SADA,
    };
  }
  return {
    title: "Later milestones",
    text: "Roudhri (85), Kaala Swaroopa (90), Thrayambaka (95) and the centenary can be arranged on request.",
  };
}

/** "Find your ceremony": type an age, see the matching ceremony. */
export function AgeFinder() {
  const inputId = useId();
  const [value, setValue] = useState("");
  const age = Number(value);
  const result = value !== "" && age >= 1 && age <= 120 ? findCeremony(age) : null;

  return (
    <form
      className={styles.box}
      data-section="age-finder"
      onSubmit={(event) => event.preventDefault()}
    >
      <label htmlFor={inputId} className={styles.label}>
        Find your ceremony
        <span className={styles.hint}>Enter the person&apos;s age in completed years</span>
      </label>
      <input
        id={inputId}
        className={styles.input}
        type="number"
        inputMode="numeric"
        min={1}
        max={120}
        placeholder="e.g. 70"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <div className={styles.result} aria-live="polite">
        {result ? (
          <>
            <strong>{result.title}</strong>
            <span>{result.text}</span>
            {result.href ? (
              <Link href={result.href} className={styles.link}>
                Read the full guide →
              </Link>
            ) : null}
            <small>A guide only. Your priest confirms the ceremony and date.</small>
          </>
        ) : (
          <span className={styles.idle}>Type an age to see the matching ceremony.</span>
        )}
      </div>
    </form>
  );
}
