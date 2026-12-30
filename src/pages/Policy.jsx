import { POLICIES, UPDATED } from "./policies.js";

export default function Policy({ slug }) {
  const { title, sections } = POLICIES[slug];
  return (
    <article className="mx-auto max-w-2xl px-5 py-8">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-1 text-sm">Draft for legal review. Last updated {UPDATED}.</p>
      {sections.map(([heading, lines]) => (
        <section key={heading}>
          <h2>{heading}</h2>
          {lines.map((line) => <p key={line} className="mb-3">{line}</p>)}
        </section>
      ))}
    </article>
  );
}
