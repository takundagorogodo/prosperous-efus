import Link from "next/link";
export const metadata = { title: "Sample page", robots: { index: false } };
export default function SampleArticlePage() {
  return (
    <main>
      <article className="px-6 py-12">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm uppercase tracking-widest text-link">
            Sample category
          </p>
          <h1 className="mt-2 font-headline text-[32px] leading-tight text-navy md:text-5xl">
            Sample article headline goes here
          </h1>
          <p className="mt-3 text-xl text-ink/80">
            A sample subheadline that summarises the story in one sentence.
          </p>
          <p className="mt-4 border-y border-silver py-2 text-base text-ink/70">
            By Author name · Publication date
          </p>

          <div className="mt-6 aspect-video bg-mist" />
          <p className="mt-2 text-sm text-ink/70">
            Image caption and credit appear here.
          </p>

          <div className="mt-8 space-y-5">
            <p>
              This is placeholder body text. Real articles will be written and
              published through the admin dashboard.
            </p>
            <p>
              Each paragraph here is only an example of the reading layout.
              Nothing on this page is real news.
            </p>
          </div>

          <p className="mt-10 border-t border-silver pt-4 text-base text-ink/70">
            Sharing buttons will be added once the site is live.
          </p>
        </div>
      </article>

      <section className="bg-mist px-6 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-headline text-[28px] text-navy">
            Related articles
          </h2>
          <p className="mt-3 text-link underline">
            <Link href="/articles">Back to all articles</Link>
          </p>
        </div>
      </section>
    </main>
  );
}