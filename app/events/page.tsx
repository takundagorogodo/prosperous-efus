import Link from "next/link";
export const metadata = { title: "Events", description: "Campus event announcements, coverage and reports." };

const sections = ["Upcoming events", "Past event reports"];

export default function EventsPage() {
  return (
    <main>
      <section className="bg-navy px-6 py-12 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-headline text-[32px] md:text-5xl">Events</h1>
          <p className="mt-2 text-silver">
            Announcements, coverage and reports from campus events.
          </p>
        </div>
      </section>

      <section className="px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <p className="text-base text-ink/70">
            Sample content for design purposes only. No real events are listed.
          </p>

          {sections.map((heading) => (
            <div key={heading} className="mt-10">
              <h2 className="border-b border-silver pb-2 font-headline text-[28px] text-navy">
                {heading}
              </h2>
              <div className="mt-6 grid gap-8 md:grid-cols-2">
                {[1, 2].map((n) => (
                  <article key={n} className="flex gap-5">
                    <div className="flex h-24 w-24 shrink-0 items-center justify-center bg-navy text-center text-sm text-white">
                      Date
                      <br />
                      TBA
                    </div>
                    <div>
                      <h3 className="font-headline text-2xl text-navy">
                        <Link
                          href="/events/sample-event"
                          className="hover:underline"
                        >
                          Sample event title
                        </Link>
                      </h3>
                      <p className="mt-1 text-base">Location to be announced</p>
                      <p className="mt-1 text-base text-ink/70">
                        Placeholder description of the event.
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}