"use client";

import Link from "next/link";
import { useState } from "react";

const categories = [
  "All",
  "News",
  "Campus reports",
  "Features",
  "Interviews",
  "Opinion",
  "Education",
  "Student stories",
  "Editorials",
];

const samples = [
  { category: "News", title: "Sample news headline" },
  { category: "Campus reports", title: "Sample campus report headline" },
  { category: "Features", title: "Sample feature headline" },
  { category: "Opinion", title: "Sample opinion headline" },
  { category: "Education", title: "Sample education headline" },
  { category: "Student stories", title: "Sample student story headline" },
];

export default function ArticlesPage() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const results = samples.filter(
    (item) =>
      (category === "All" || item.category === category) &&
      item.title.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <main>
      <section className="bg-navy px-6 py-12 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-headline text-[32px] md:text-5xl">Articles</h1>
          <p className="mt-2 text-silver">
            News, reports, features and opinion.
          </p>
        </div>
      </section>

      <section className="px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <label className="block">
            <span className="text-base">Search articles</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a word..."
              className="mt-1 w-full border border-silver px-3 py-2 md:max-w-md"
            />
          </label>

          <nav
            aria-label="Article categories"
            className="mt-4 flex flex-wrap gap-2 border-b border-silver pb-4"
          >
            {categories.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setCategory(name)}
                aria-pressed={category === name}
                className={`border px-3 py-1 text-base ${
                  category === name
                    ? "border-navy bg-navy text-white"
                    : "border-silver text-navy hover:bg-mist"
                }`}
              >
                {name}
              </button>
            ))}
          </nav>
          <p className="mt-4 text-base text-ink/70">
            Sample content for design purposes only.
          </p>

          {results.length === 0 ? (
            <p className="mt-8">No articles match your search.</p>
          ) : (
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {results.map((item) => (
                <article
                  key={item.title}
                  className="border-t-2 border-navy pt-3"
                >
                  <div className="aspect-video bg-mist" />
                  <p className="mt-3 text-sm uppercase tracking-widest text-link">
                    {item.category}
                  </p>
                  <h2 className="mt-1 font-headline text-2xl text-navy">
                    <Link
                      href="/articles/sample-article"
                      className="hover:underline"
                    >
                      {item.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-base">Placeholder summary text.</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}