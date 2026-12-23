export const metadata = {
  title: "Editorial policy",
  description: "How Prosperous EFUS reports, corrects and publishes.",
};

export default function EditorialPolicyPage() {
  return (
    <main>
      <section className="bg-navy px-6 py-12 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-headline text-[32px] md:text-5xl">
            Editorial policy
          </h1>
          <p className="mt-2 text-silver">How we report and publish.</p>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-3xl space-y-10">
          <div>
            <h2 className="font-headline text-[28px] text-navy">
              Independence
            </h2>
            <p className="mt-3">
              Prosperous EFUS is an independent media platform. It is not the
              official website or media department of Aditya University, and it
              does not claim any university affiliation or endorsement. When we
              cover the university, we aim to be accurate, fair and
              independent.
            </p>
          </div>

          <div>
            <h2 className="font-headline text-[28px] text-navy">
              Permission and consent
            </h2>
            <p className="mt-3">
              We ask for permission before interviewing someone and before
              publishing their interview.
            </p>
          </div>

          <div>
            <h2 className="font-headline text-[28px] text-navy">
              Paid content
            </h2>
            <p className="mt-3">
              Prosperous EFUS does not currently publish paid content. If this
              changes, any sponsored material will be clearly labelled so that
              readers can tell it apart from our reporting.
            </p>
          </div>

          <div>
            <h2 className="font-headline text-[28px] text-navy">
              Submissions
            </h2>
            <p className="mt-3">
              Stories, tips and announcements sent to us are reviewed by our
              editors before anything is published. Sending a submission does
              not guarantee publication.
            </p>
          </div>

          <div>
            <h2 className="font-headline text-[28px] text-navy">Corrections</h2>
            <p className="mt-3">
              If we make a mistake, we will correct it openly. To report an
              error, contact us at{" "}
              <a
                href="mailto:gorogodotakundah26@gmail.com"
                className="text-link underline"
              >
                gorogodotakundah26@gmail.com
              </a>
              .
            </p>
          </div>

          <p className="border-t border-silver pt-4 text-base text-ink/70">
            Last updated: December 2026
          </p>
        </div>
      </section>
    </main>
  );
}