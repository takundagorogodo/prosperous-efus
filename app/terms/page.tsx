import Link from "next/link";

export const metadata = {
  title: "Terms",
  description: "Terms for using the Prosperous EFUS website.",
};

export default function TermsPage() {
  return (
    <main>
      <section className="bg-navy px-6 py-12 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-headline text-[32px] md:text-5xl">
            Terms of use
          </h1>
          <p className="mt-2 text-silver">
            The rules for using this website.
          </p>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-3xl space-y-10">
          <div>
            <h2 className="font-headline text-[28px] text-navy">
              Using this website
            </h2>
            <p className="mt-3">
              By using this website you agree to these terms. If you do not
              agree, please do not use the site.
            </p>
          </div>

          <div>
            <h2 className="font-headline text-[28px] text-navy">
              Independence
            </h2>
            <p className="mt-3">
              Prosperous EFUS is an independent media platform. It is not the
              official website of Aditya University or any other institution we
              cover, and nothing here should be read as an official statement
              from them.
            </p>
          </div>

          <div>
            <h2 className="font-headline text-[28px] text-navy">
              Our content
            </h2>
            <p className="mt-3">
              Unless stated otherwise, the stories, photographs and videos we
              publish belong to Prosperous EFUS or to the people who created
              them. Please do not copy or republish them without our
              permission. You are welcome to link to our pages.
            </p>
          </div>

          <div>
            <h2 className="font-headline text-[28px] text-navy">
              Sample content
            </h2>
            <p className="mt-3">
              Some pages may currently show sample content that is clearly
              labelled. Sample content is not real news.
            </p>
          </div>

          <div>
            <h2 className="font-headline text-[28px] text-navy">
              Accuracy and corrections
            </h2>
            <p className="mt-3">
              We aim to be accurate and to correct mistakes openly. See our{" "}
              <Link href="/editorial-policy" className="text-link underline">
                editorial policy
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="font-headline text-[28px] text-navy">
              Links to other sites
            </h2>
            <p className="mt-3">
              We may link to other websites, such as YouTube. We do not control
              them and are not responsible for their content.
            </p>
          </div>

          <div>
            <h2 className="font-headline text-[28px] text-navy">Changes</h2>
            <p className="mt-3">
              We may update these terms from time to time. The date below shows
              when they were last changed.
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