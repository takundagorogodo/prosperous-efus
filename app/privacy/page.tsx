export const metadata = {
  title: "Privacy policy",
  description: "How Prosperous EFUS handles personal information.",
};

export default function PrivacyPage() {
  return (
    <main>
      <section className="bg-navy px-6 py-12 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-headline text-[32px] md:text-5xl">
            Privacy policy
          </h1>
          <p className="mt-2 text-silver">
            How we handle personal information.
          </p>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-3xl space-y-10">
          <div>
            <h2 className="font-headline text-[28px] text-navy">
              Where things stand today
            </h2>
            <p className="mt-3">
              At the moment, this website does not collect personal information
              from visitors. Our contact, story submission and newsletter forms
              are not active yet, and we do not use analytics tools.
            </p>
          </div>

          <div>
            <h2 className="font-headline text-[28px] text-navy">
              Before we collect anything
            </h2>
            <p className="mt-3">
              When we switch on a feature that collects personal information,
              such as a contact form, story submissions, a newsletter or visitor
              statistics, we will update this policy first. It will explain what
              we collect, why, and how long we keep it.
            </p>
          </div>

          <div>
            <h2 className="font-headline text-[28px] text-navy">
              Other services
            </h2>
            <p className="mt-3">
              Our site links to our YouTube channel. YouTube is run by a third
              party and has its own privacy policy. The company that hosts this
              website may also keep standard technical records of visits, such
              as the time of a request.
            </p>
          </div>

          <div>
            <h2 className="font-headline text-[28px] text-navy">
              Questions and requests
            </h2>
            <p className="mt-3">
              If you have a question about privacy or about information you have
              sent us, contact{" "}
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