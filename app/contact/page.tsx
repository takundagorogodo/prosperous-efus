export const metadata = { title: "Contact", description: "Contact Prosperous EFUS for enquiries, interview requests and collaborations." };


const reasons = [
  "General enquiry",
  "Interview request",
  "Event coverage enquiry",
  "Collaboration request",
];

export default function ContactPage() {
  return (
    <main>
      <section className="bg-navy px-6 py-12 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-headline text-[32px] md:text-5xl">Contact</h1>
          <p className="mt-2 text-silver">
            Get in touch with Prosperous EFUS.
          </p>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
          <div>
            <h2 className="border-b border-silver pb-2 font-headline text-[28px] text-navy">
              Send us a message
            </h2>
            <p className="mt-3 text-base text-ink/70">
              The contact form is coming soon and is not active yet.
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
                <span className="text-base">Reason</span>
                <select
                  disabled
                  className="mt-1 w-full border border-silver bg-mist px-3 py-2 opacity-60"
                >
                  {reasons.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-base">Message</span>
                <textarea
                  disabled
                  rows={5}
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
              What you can contact us about
            </h2>
            <ul className="mt-4 list-disc space-y-1 pl-6">
              {reasons.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>

            <h2 className="mt-10 border-b border-silver pb-2 font-headline text-[28px] text-navy">
              Follow us
            </h2>
            <p className="mt-4">
              <a
                href="https://www.youtube.com/channel/UCHfodNYOe8UKUDdsNNL-adA"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link underline"
              >
                YouTube
              </a>
            </p>
            <p className="mt-2 text-ink/70">
              Other social media links: coming soon
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}