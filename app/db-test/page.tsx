import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Database test",
  robots: { index: false },
};

async function CategoryList() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("categories")
    .select("id, name, slug")
    .order("id");

  if (error) {
    return <p className="text-red-700">Error: {error.message}</p>;
  }

  return (
    <ul className="mt-4 list-disc space-y-1 pl-6">
      {data.map((c) => (
        <li key={c.id}>
          {c.name} <span className="text-ink/60">({c.slug})</span>
        </li>
      ))}
    </ul>
  );
}

export default function DbTestPage() {
  return (
    <main className="px-6 py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-headline text-[32px] text-navy">Database test</h1>
        <p className="mt-2 text-ink/70">
          Temporary page. Categories below are read live from Supabase.
        </p>
        <Suspense fallback={<p className="mt-4">Loading...</p>}>
          <CategoryList />
        </Suspense>
      </div>
    </main>
  );
}