export const metadata = { title: "Submit a story", description: "Send us a campus story, achievement, event announcement or news tip." };
const types = [
  "Achievement",
  "Campus story",
  "Event announcement",
  "News tip",
  "Interview request",
  "Suggestion",
];

export default function SubmitPage() {
  return (
    <main>
      <section className="bg-navy px-6 py-12 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-headline text-[32px] md:text-5xl">
            Submit a story
          </h1>
          <p className="mt-2 text-silver">
            Have something the campus should know about? Tell us.
          </p>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
          <div>
            <h2 className="border-b border-silver pb-2 font-headline text-[28px] text-navy">
              Your submission
            </h2>
            <p className="mt-3 text-base text-ink/70">
              The submission form is coming soon and is not active yet.
            </p>

            <form className="mt-6 space-y-4">
              <label className="block">
                <span className="text-base">Your name</span>
                <input
                  type="text"
                  disabled
                  className="mt-1 w-full border border-silver bg-mist px-3 py-2 opacity-60"
                />
              </label>
              <label className="block">
                <span className="text-base">Email address</span>
                <input
                  type="email"
                  disabled
                  className="mt-1 w-full border border-silver bg-mist px-3 py-2 opacity-60"
                />
              </label>
              <label className="block">
                <span className="text-base">Type of submission</span>
                <select
                  disabled
                  className="mt-1 w-full border border-silver bg-mist px-3 py-2 opacity-60"
                >
                  {types.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-base">Title</span>
                <input
                  type="text"
                  disabled
                  className="mt-1 w-full border border-silver bg-mist px-3 py-2 opacity-60"
                />
              </label>
              <label className="block">
                <span className="text-base">Details</span>
                <textarea
                  disabled
                  rows={6}
                  className="mt-1 w-full border border-silver bg-mist px-3 py-2 opacity-60"
                />
              </label>
              <button
                type="button"
                disabled
                className="bg-navy px-6 py-3 text-white opacity-60"
              >
                Coming soon
              </button>
            </form>
          </div>

          <div>
            <h2 className="border-b border-silver pb-2 font-headline text-[28px] text-navy">
              What you can send us
            </h2>
            <ul className="mt-4 list-disc space-y-1 pl-6">
              {types.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>

            <h2 className="mt-10 border-b border-silver pb-2 font-headline text-[28px] text-navy">
              How it works
            </h2>
            <p className="mt-4">
              Every submission is reviewed by our editors before anything is
              published. We may contact you to check details. Sending a
              submission does not guarantee publication.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}