import Link from "next/link";
export const metadata = { title: "Sample page", robots: { index: false } };
const questions = [
  "Sample question one goes here?",
  "Sample question two goes here?",
  "Sample question three goes here?",
];

export default function SampleInterviewPage() {
  return (
    <main>
      <article className="px-6 py-12">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm uppercase tracking-widest text-link">
            Sample interview category
          </p>
          <h1 className="mt-2 font-headline text-[32px] leading-tight text-navy md:text-5xl">
            Sample interview headline goes here
          </h1>

          <div className="mt-6 flex items-center gap-5 border-y border-silver py-4">
            <div className="h-24 w-24 shrink-0 bg-mist" />
            <div>
              <p className="font-headline text-2xl text-navy">Interviewee name</p>
              <p className="text-base">Designation</p>
              <p className="text-base">University or organisation</p>
              <p className="text-base text-ink/70">Publication date</p>
            </div>
          </div>

          <p className="mt-6 text-xl text-ink/80">
            A sample introduction explains who the interviewee is and why this
            conversation matters.
          </p>

          <div className="mt-8 flex aspect-video items-center justify-center bg-navy text-silver">
            Embedded video will appear here
          </div>

          <div className="mt-10 space-y-8">
            {questions.map((q) => (
              <div key={q}>
                <p className="font-headline text-2xl text-navy">{q}</p>
                <p className="mt-2">
                  Placeholder answer text. Real answers will be added through
                  the admin dashboard.
                </p>
              </div>
            ))}
          </div>

          <p className="mt-10 border-t border-silver pt-4 text-base text-ink/70">
            Sample content for design purposes only. Sharing buttons will be
            added once the site is live.
          </p>
        </div>
      </article>

      <section className="bg-mist px-6 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-headline text-[28px] text-navy">
            Related interviews
          </h2>
          <p className="mt-3 text-link underline">
            <Link href="/interviews">Back to all interviews</Link>
          </p>
        </div>
      </section>
    </main>
  );
}