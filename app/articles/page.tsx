import Link from "next/link";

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
          <nav
            aria-label="Article categories"
            className="flex flex-wrap gap-2 border-b border-silver pb-4"
          >
            {categories.map((name) => (
              <span
                key={name}
                className="border border-silver px-3 py-1 text-base text-navy"
              >
                {name}
              </span>
            ))}
          </nav>
          <p className="mt-4 text-base text-ink/70">
            Sample content for design purposes only. Filtering will work once
            real articles exist.
          </p>

          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {samples.map((item) => (
              <article key={item.title} className="border-t-2 border-navy pt-3">
                <div className="aspect-video bg-mist" />
                <p className="mt-3 text-sm uppercase tracking-widest text-link">
                  {item.category}
                </p>
                                <h2 className="mt-1 font-headline text-2xl text-navy">
                  <Link href="/articles/sample-article" className="hover:underline">
                    {item.title}
                  </Link>
                </h2>
                <p className="mt-2 text-base">Placeholder summary text.</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}