"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { heroRows } from "@/data/content";

type Token = { t: string; c?: "pipe" | "cmd" | "str" };

const QUERY: Token[] = [
  { t: "| ", c: "pipe" },
  { t: "inputlookup", c: "cmd" },
  { t: " engineers.csv " },
  { t: "| ", c: "pipe" },
  { t: "search", c: "cmd" },
  { t: " name=" },
  { t: '"madhav"', c: "str" },
  { t: " " },
  { t: "| ", c: "pipe" },
  { t: "table", c: "cmd" },
  { t: " field value" },
];
const TOTAL = QUERY.reduce((n, tok) => n + tok.t.length, 0);

export default function HeroSearch() {
  const [typed, setTyped] = useState(0);
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const run = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setTyped(TOTAL);
      setDone(true);
      return;
    }
    setDone(false);
    setTyped(0);
    timer.current = setInterval(() => {
      setTyped((n) => {
        if (n + 1 >= TOTAL) {
          if (timer.current) clearInterval(timer.current);
          setTimeout(() => setDone(true), 350);
          return TOTAL;
        }
        return n + 1;
      });
    }, 32);
  }, []);

  useEffect(() => {
    run();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [run]);

  let remaining = typed;
  const rendered = QUERY.map((tok, i) => {
    const slice = tok.t.slice(0, Math.max(0, remaining));
    remaining -= tok.t.length;
    return slice ? (
      <span key={i} className={tok.c ? `spl-${tok.c}` : undefined}>
        {slice}
      </span>
    ) : null;
  });

  return (
    <div className="search">
      <div className="search-bar">
        <code className="search-query" aria-label="Search query">
          {rendered}
          {!done && <span className="caret" aria-hidden="true" />}
        </code>
        <button type="button" className="search-run" onClick={run}>
          Run search
        </button>
      </div>

      <div className="search-results" aria-live="polite">
        {done ? (
          <>
            <p className="search-meta">
              {heroRows.length} results in 0.06 seconds
            </p>
            <table>
              <thead>
                <tr>
                  <th scope="col">field</th>
                  <th scope="col">value</th>
                </tr>
              </thead>
              <tbody>
                {heroRows.map(([field, value]) => (
                  <tr key={field}>
                    <td>{field}</td>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        ) : (
          <p className="search-meta">Searching…</p>
        )}
      </div>
    </div>
  );
}
