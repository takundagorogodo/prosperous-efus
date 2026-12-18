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
    </main>
  );
}