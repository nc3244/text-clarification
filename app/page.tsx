"use client";

import { useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    const trimmed = text.trim();
    if (!trimmed) {
      setError("Enter some text to clarify.");
      return;
    }
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const res = await fetch("/api/clarify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: trimmed }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong.");
        return;
      }
      setResult(data.result ?? null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Request failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Text Clarification</h1>
        <p className={styles.subtitle}>
          Paste text below and we’ll rewrite it to be clearer and more concise.
        </p>
        <textarea
          className={styles.textarea}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste or type your text here…"
          rows={6}
          disabled={loading}
          aria-label="Input text to clarify"
        />
        <button
          type="button"
          className={styles.button}
          onClick={handleClick}
          disabled={loading}
          aria-busy={loading}
        >
          {loading ? "Clarifying…" : "Clarify"}
        </button>
        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
        {result != null && (
          <section className={styles.result} aria-live="polite">
            <h2 className={styles.resultTitle}>Result</h2>
            <div className={styles.resultText}>{result}</div>
          </section>
        )}
      </div>
    </main>
  );
}
