import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="bg-navy px-6 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-silver uppercase tracking-widest text-sm">
            Independent campus media
          </p>
          <h1 className="mt-3 max-w-3xl font-headline text-[32px] leading-tight md:text-5xl">
            Stories That Inspire. Voices That Matter.
          </h1>
          <p className="mt-4 max-w-2xl text-silver">
            Prosperous EFUS covers campus news, interviews, student
            achievements and events, starting with Aditya University.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/articles"
              className="bg-white px-6 py-3 font-semibold text-navy hover:bg-silver"
            >
              Read the latest
            </Link>
            <Link
              href="/videos"
              className="border border-silver px-6 py-3 hover:bg-white hover:text-navy"
            >
              Watch videos
            </Link>
          </div>
        </div>
      </section>
            <section className="px-6 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="border-b border-silver pb-2 font-headline text-[28px] text-navy">
            Latest stories
          </h2>
          <p className="mt-2 text-base text-ink/70">
            Sample content for design purposes only. Not real news.
          </p>

          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {[
              { tag: "Campus", title: "Sample headline for a campus report" },
              { tag: "Interviews", title: "Sample headline for a student interview" },
              { tag: "Events", title: "Sample headline for an upcoming event" },
            ].map((story) => (
              <article key={story.title} className="border-t-2 border-navy pt-3">
                <div className="aspect-video bg-mist" />
                <p className="mt-3 text-sm uppercase tracking-widest text-link">
                  {story.tag}
                </p>
                <h3 className="mt-1 font-headline text-2xl text-navy">
                  {story.title}
                </h3>
                <p className="mt-2 text-base">
                  Placeholder text. Real stories will appear here once the
                  admin dashboard is built.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
            <section className="bg-mist px-6 py-14">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
          <div>
            <h2 className="border-b border-silver pb-2 font-headline text-[28px] text-navy">
              Featured interviews
            </h2>
            <ul className="mt-6 space-y-6">
              {[
                "Sample interview with a student leader",
                "Sample interview with a faculty member",
              ].map((title) => (
                <li key={title} className="flex gap-4">
                  <div className="h-20 w-20 shrink-0 bg-silver" />
                  <div>
                    <p className="text-sm uppercase tracking-widest text-link">
                      Interview
                    </p>
                    <h3 className="font-headline text-xl text-navy">{title}</h3>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="border-b border-silver pb-2 font-headline text-[28px] text-navy">
              Upcoming events
            </h2>
            <ul className="mt-6 space-y-6">
              {[
                "Sample campus event announcement",
                "Sample club activity announcement",
              ].map((title) => (
                <li key={title} className="flex gap-4">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center bg-navy text-center text-sm text-white">
                    Date
                    <br />
                    TBA
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-widest text-link">
                      Event
                    </p>
                    <h3 className="font-headline text-xl text-navy">{title}</h3>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-6xl text-base text-ink/70">
          Sample content for design purposes only.
        </p>
      </section>
    </main>
  );
}