import type { ReactNode } from "react";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div data-zone="main">
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}
