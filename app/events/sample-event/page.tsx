import Link from "next/link";
export const metadata = { title: "Sample page", robots: { index: false } };
export default function SampleEventPage() {
  return (
    <main>
      <article className="px-6 py-12">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm uppercase tracking-widest text-link">
            Sample event
          </p>
          <h1 className="mt-2 font-headline text-[32px] leading-tight text-navy md:text-5xl">
            Sample event title goes here
          </h1>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="flex aspect-[3/4] items-center justify-center bg-mist text-ink/70">
              Event poster
            </div>
            <dl className="space-y-4 border-t-2 border-navy pt-3">
              <div>
                <dt className="text-sm uppercase tracking-widest text-link">
                  Date and time
                </dt>
                <dd>To be announced</dd>
              </div>
              <div>
                <dt className="text-sm uppercase tracking-widest text-link">
                  Location
                </dt>
                <dd>To be announced</dd>
              </div>
              <div>
                <dt className="text-sm uppercase tracking-widest text-link">
                  Registration
                </dt>
                <dd className="text-ink/70">
                  Registration link will appear here when available.
                </dd>
              </div>
            </dl>
          </div>

          <h2 className="mt-10 font-headline text-[28px] text-navy">
            About this event
          </h2>
          <p className="mt-3">
            Placeholder description. Real event details will be added through
            the admin dashboard.
          </p>

          <h2 className="mt-10 font-headline text-[28px] text-navy">
            Photos and video
          </h2>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            <div className="aspect-video bg-mist" />
            <div className="flex aspect-video items-center justify-center bg-navy text-silver">
              Video placeholder
            </div>
          </div>

          <h2 className="mt-10 font-headline text-[28px] text-navy">
            After-event report
          </h2>
          <p className="mt-3 text-ink/70">
            A report will be published here after the event takes place.
          </p>

          <p className="mt-10 border-t border-silver pt-4 text-base text-ink/70">
            Sample content for design purposes only.
          </p>
          <p className="mt-3 text-link underline">
            <Link href="/events">Back to all events</Link>
          </p>
        </div>
      </article>
    </main>
  );
}