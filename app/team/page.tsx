export const metadata = { title: "Our team", description: "The people behind Prosperous EFUS." };

const roles = [
  "Journalists",
  "Reporters",
  "Interviewers",
  "Photographers",
  "Editors",
  "Video producers",
  "Contributors",
];

export default function TeamPage() {
  return (
    <main>
      <section className="bg-navy px-6 py-12 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-headline text-[32px] md:text-5xl">Our team</h1>
          <p className="mt-2 text-silver">
            The people behind Prosperous EFUS.
          </p>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-6xl">
          <h2 className="border-b border-silver pb-2 font-headline text-[28px] text-navy">
            Founder
          </h2>
          <div className="mt-6 flex items-center gap-5">
            <div className="h-28 w-28 shrink-0 bg-mist" />
            <div>
              <p className="font-headline text-2xl text-navy">
                Gorogodo Takunda
              </p>
              <p className="text-base">Founder, Prosperous EFUS</p>
            </div>
          </div>

          <h2 className="mt-12 border-b border-silver pb-2 font-headline text-[28px] text-navy">
            Join us
          </h2>
          <p className="mt-4 max-w-2xl">
            Prosperous EFUS is growing. We plan to welcome people in the
            following roles:
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {roles.map((role) => (
              <li
                key={role}
                className="border border-silver px-3 py-1 text-base text-navy"
              >
                {role}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-base text-ink/70">
            Contributor applications are coming soon. Photo and role details
            will be added as the team grows.
          </p>
        </div>
      </section>
    </main>
  );
}