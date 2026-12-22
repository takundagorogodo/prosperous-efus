export const metadata = { title: "Campus", description: "Campus news, clubs, announcements and student experiences." };
const topics = [
  "Campus news",
  "Student activities",
  "Clubs and societies",
  "Campus developments",
  "University announcements",
  "Student experiences",
  "Educational updates",
];

export default function CampusPage() {
  return (
    <main>
      <section className="bg-navy px-6 py-12 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-headline text-[32px] md:text-5xl">Campus</h1>
          <p className="mt-2 text-silver">
            Life, news and developments around the university.
          </p>
        </div>
      </section>

      <section className="px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <p className="text-base text-ink/70">
            Sample content for design purposes only. Prosperous EFUS is an
            independent publication, not the official voice of the university.
          </p>

          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {topics.map((name) => (
              <article key={name} className="border-t-2 border-navy pt-3">
                <div className="aspect-video bg-mist" />
                <p className="mt-3 text-sm uppercase tracking-widest text-link">
                  {name}
                </p>
                <h2 className="mt-1 font-headline text-xl text-navy">
                  Sample campus headline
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