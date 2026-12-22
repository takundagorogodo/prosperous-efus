export const metadata = { title: "Videos", description: "Interviews, campus reports and event coverage on video." };
const categories = [
  "All",
  "Interviews",
  "Campus reporting",
  "Event coverage",
  "Documentary-style",
];

export default function VideosPage() {
  return (
    <main>
      <section className="bg-navy px-6 py-12 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-headline text-[32px] md:text-5xl">Videos</h1>
          <p className="mt-2 text-silver">
            Interviews, campus reports and event coverage.
          </p>
        </div>
      </section>

      <section className="px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <nav
            aria-label="Video categories"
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

          <h2 className="mt-10 font-headline text-[28px] text-navy">
            Featured video
          </h2>
          <div className="mt-4 flex aspect-video max-w-3xl items-center justify-center bg-navy text-silver">
            Featured video placeholder
          </div>

          <h2 className="mt-10 border-b border-silver pb-2 font-headline text-[28px] text-navy">
            Latest uploads
          </h2>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n}>
                <div className="flex aspect-video items-center justify-center bg-navy text-silver">
                  Video placeholder
                </div>
                <p className="mt-2 font-headline text-xl text-navy">
                  Sample video title
                </p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-base text-ink/70">
            Sample content for design purposes only.
          </p>
          <a
            href="https://www.youtube.com/channel/UCHfodNYOe8UKUDdsNNL-adA"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-link underline"
          >
            Watch everything on our YouTube channel
          </a>
        </div>
      </section>
    </main>
  );
}