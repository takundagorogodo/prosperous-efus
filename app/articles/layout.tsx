import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Articles",
  description: "News, campus reports, features and opinion.",
};

export default function ArticlesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}