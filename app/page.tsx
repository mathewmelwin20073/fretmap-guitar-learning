import Link from "next/link";

const features = [
  {
    title: "AI Practice Plan",
    description:
      "Build a steady practice routine with personalized lessons and bite-sized goals.",
    href: "/practice",
    action: "Explore practice",
  },
  {
    title: "Chord Library",
    description:
      "Get started with clear chord breakdowns made for learning one step at a time.",
    href: "/chords",
    action: "Browse chords",
  },
  {
    title: "Your Progress",
    description:
      "Keep your momentum going and see how far your guitar practice takes you.",
    href: "/progress",
    action: "View progress",
  },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="flex flex-1 flex-col items-center justify-center bg-zinc-950 px-6 py-24 text-center text-white">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
          Your guitar journey starts here
        </p>
        <h1 className="max-w-3xl text-5xl font-bold tracking-tight sm:text-6xl">
          Make guitar practice a habit.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-300">
          FretMap helps beginners build confidence with guided practice plans,
          approachable chord lessons, and progress you can feel.
        </p>
        <Link
          href="/practice"
          className="mt-9 rounded-full bg-emerald-400 px-6 py-3 font-semibold text-zinc-950 transition-colors hover:bg-emerald-300"
        >
          Start practicing
        </Link>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-5 px-6 py-16 sm:grid-cols-3">
        {features.map((feature) => (
          <article
            key={feature.href}
            className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800"
          >
            <h2 className="text-xl font-semibold">{feature.title}</h2>
            <p className="mt-3 leading-7 text-zinc-600 dark:text-zinc-400">
              {feature.description}
            </p>
            <Link
              href={feature.href}
              className="mt-5 inline-block font-medium text-emerald-700 hover:underline dark:text-emerald-400"
            >
              {feature.action} <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}
