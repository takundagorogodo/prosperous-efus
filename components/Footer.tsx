import Link from "next/link";

const links = [
  { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/contact" },
  { label: "Submit a Story", href: "/submit" },
  { label: "Editorial Policy", href: "/editorial-policy" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <p className="font-headline text-2xl">Prosperous EFUS</p>
        <p className="text-silver">Stories That Inspire. Voices That Matter.</p>

        <nav className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:underline">
              {link.label}
            </Link>
          ))}
        </nav>

        <p className="mt-6">
          <a
            href="https://www.youtube.com/channel/UCHfodNYOe8UKUDdsNNL-adA"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Watch us on YouTube
          </a>
        </p>
        <p className="mt-2 text-silver">
          Other social media links: coming soon
        </p>

        <div className="mt-6 border-t border-silver pt-4 text-base text-silver">
          <p>
            Prosperous EFUS is an independent media platform. It is not an
            official publication of Aditya University.
          </p>
          <p className="mt-2">© 2026 Prosperous EFUS</p>
        </div>
      </div>
    </footer>
  );
}
