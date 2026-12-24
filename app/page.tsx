import { evaluateGate } from "../lib/decisionGate";

const examples = [
  { label: "Alle Nachweise bestätigt", states: ["VERIFIED", "VERIFIED"] as const },
  { label: "Nachweis fehlt", states: ["VERIFIED", "MISSING"] as const },
  { label: "Keine Nachweise vorhanden", states: [] as const },
  { label: "Widersprüchliche Nachweise", states: ["VERIFIED", "CONFLICTING"] as const },
];

export default function HomePage() {
  return (
    <main className="shell">
      <section className="hero">
        <p className="eyebrow">INSTAURIUS · Recruiter-Demo</p>
        <h1>Typisierte Entscheidungen. Explizite Zustände. Testbares Verhalten.</h1>
        <p className="lead">
          Eine kleine öffentliche Demo, die zeigt, wie ich Entscheidungslogik in TypeScript strukturiere.
        </p>
      </section>

      <section className="grid">
        {examples.map((example) => {
          const result = evaluateGate([...example.states]);
          return (
            <article className="card" key={example.label}>
              <h2>{example.label}</h2>
              <p>{example.states.length ? example.states.join(" · ") : "Keine Daten"}</p>
              <strong>{result.status}</strong>
              <small>{result.reason}</small>
            </article>
          );
        })}
      </section>

      <section className="stack">
        <h2>Tech-Stack</h2>
        <p>Next.js · React · TypeScript · Vitest · Git/GitHub</p>
      </section>
    </main>
  );
}
