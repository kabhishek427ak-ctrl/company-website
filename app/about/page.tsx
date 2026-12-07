
"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

const values = [
  {
    icon: "🎯",
    title: "Our Mission",
    description:
      "Our mission is to help businesses grow through innovative technology, thoughtful design and reliable digital solutions.",
  },
  {
    icon: "🚀",
    title: "Our Vision",
    description:
      "Our vision is to create meaningful digital experiences that empower businesses and make technology more accessible.",
  },
  {
    icon: "🤝",
    title: "Our Values",
    description:
      "We believe in creativity, transparency, collaboration and delivering quality in everything we build.",
  },
];

export default function About() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white">

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-100 px-6 py-24 dark:from-gray-900 dark:via-gray-950 dark:to-blue-950 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">

            <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300">
              About Our Company
            </span>

            <h1 className="mt-8 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
              Turning ideas into{" "}
              <span className="text-blue-600 dark:text-blue-400">
                digital experiences.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-300">
              We are dedicated to helping businesses succeed through
              modern technology, creative thinking and meaningful
              digital solutions.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/team"
                className="rounded-lg bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Meet Our Team →
              </Link>

              <button
                onClick={() => router.push("/contact")}
                className="rounded-lg border border-gray-300 px-7 py-3.5 font-semibold transition hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
              >
                Contact Us
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          <div>
            <p className="font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              Who We Are
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Building solutions that make a difference
            </h2>

            <p className="mt-6 leading-8 text-gray-600 dark:text-gray-400">
              Welcome to our company. We focus on delivering digital
              experiences that combine functionality, creativity
              and performance.
            </p>

            <p className="mt-4 leading-8 text-gray-600 dark:text-gray-400">
              From developing modern websites to creating intuitive
              user experiences, our goal is to turn ideas into
              solutions that create value.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-10 text-white shadow-xl md:p-14">
            <div className="relative z-10">
              <span className="text-5xl">✦</span>

              <h3 className="mt-8 text-3xl font-bold">
                Innovation meets creativity.
              </h3>

              <p className="mt-4 leading-7 text-blue-100">
                We bring technology and creative thinking together
                to build better digital experiences.
              </p>
            </div>

            <div className="absolute -bottom-20 -right-16 h-64 w-64 rounded-full border-[35px] border-white/10" />
          </div>

        </div>
      </section>

      {/* Mission Vision Values */}
      <section className="bg-gray-50 px-6 py-20 dark:bg-gray-900/50">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              What Drives Us
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Our mission, vision and values
            </h2>

            <p className="mt-4 text-gray-600 dark:text-gray-400">
              The principles that guide our work and shape our approach.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.title}
                className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-3xl dark:bg-blue-950">
                  {value.icon}
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {value.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600 dark:text-gray-400">
                  {value.description}
                </p>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl rounded-3xl bg-blue-600 px-8 py-16 text-center text-white md:px-16">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Let's build something great together.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-blue-100">
            Have an idea or a project in mind? We'd love to hear from you.
          </p>

          <button
            onClick={() => router.push("/contact")}
            className="mt-8 rounded-lg bg-white px-8 py-3.5 font-semibold text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50"
          >
            Get In Touch →
          </button>
        </div>
      </section>

      {/* Back Button */}
      <div className="mx-auto max-w-7xl px-6 pb-10">
        <button
          onClick={() => router.back()}
          className="font-semibold text-gray-500 transition hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
        >
          ← Go Back
        </button>
      </div>

    </main>
  );
}
