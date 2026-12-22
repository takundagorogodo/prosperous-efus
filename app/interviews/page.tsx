import Link from "next/link";


export const metadata = { title: "Interviews", description: "Conversations with students, faculty and university leaders." };
const categories = [
  "All",
  "Students",
  "High-placement achievers",
  "University toppers",
  "Student entrepreneurs",
  "Student leaders",
  "Faculty members",
  "Professors",
  "Deans",
  "University management",
  "Alumni",
  "Guest speakers",
];

const samples = [
  { category: "Students", role: "Student" },
  { category: "Faculty members", role: "Faculty member" },
  { category: "Student leaders", role: "Student leader" },
  { category: "Alumni", role: "Alumnus" },
];

export default function InterviewsPage() {
  return (
    <main>
      <section className="bg-navy px-6 py-12 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-headline text-[32px] md:text-5xl">Interviews</h1>
          <p className="mt-2 text-silver">
            Conversations with the people who make campus life.
          </p>
        </div>
      </section>

      <section className="px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <nav
            aria-label="Interview categories"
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
          <p className="mt-4 text-base text-ink/70">
            Sample content for design purposes only. No real people are
            featured here.
          </p>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {samples.map((item) => (
              <article
                key={item.category}
                className="flex gap-5 border-t-2 border-navy pt-4"
              >
                <div className="h-28 w-28 shrink-0 bg-mist" />
                <div>
                  <p className="text-sm uppercase tracking-widest text-link">
                    {item.category}
                  </p>
                  <h2 className="mt-1 font-headline text-2xl text-navy">
                    <Link
                      href="/interviews/sample-interview"
                      className="hover:underline"
                    >
                      Sample interview with a {item.role.toLowerCase()}
                    </Link>
                  </h2>
                  <p className="mt-2 text-base">
                    Name · Designation · Organisation
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}