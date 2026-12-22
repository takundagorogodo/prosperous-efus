export const metadata = { title: "About", description: "About Prosperous EFUS, an independent digital media platform." };
export default function AboutPage() {
  return (
    <main>
      <section className="bg-navy px-6 py-12 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-headline text-[32px] md:text-5xl">About</h1>
          <p className="mt-2 text-silver">
            Stories That Inspire. Voices That Matter.
          </p>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-3xl space-y-10">
          <div>
            <h2 className="font-headline text-[28px] text-navy">
              About Prosperous EFUS
            </h2>
            <p className="mt-3">
              Prosperous EFUS is an independent digital media platform. It
              promotes journalism, reporting, interviewing, storytelling and
              campus media coverage. We begin with Aditya University, India,
              and aim to expand to other universities, colleges and
              educational institutions.
            </p>
          </div>

          <div>
            <h2 className="font-headline text-[28px] text-navy">
              What we cover
            </h2>
            <ul className="mt-3 list-disc space-y-1 pl-6">
              <li>Student achievements</li>
              <li>Faculty experiences and perspectives</li>
              <li>Interviews with university management</li>
              <li>Student placement success stories</li>
              <li>Campus news and developments</li>
              <li>University events and activities</li>
              <li>Educational opportunities</li>
              <li>Inspiring personal stories</li>
            </ul>
          </div>

          <div>
            <h2 className="font-headline text-[28px] text-navy">Founder</h2>
            <p className="mt-3">
              Prosperous EFUS was founded and is independently operated by
              Gorogodo Takunda.
            </p>
          </div>

          <div className="border-t-2 border-navy pt-4">
            <h2 className="font-headline text-[28px] text-navy">
              Independence
            </h2>
            <p className="mt-3">
              Prosperous EFUS has its own editorial identity. It is not the
              official website or media department of Aditya University, and
              it does not claim any university affiliation or endorsement. When
              we cover the university, we aim for accuracy, fairness and
              editorial independence.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}