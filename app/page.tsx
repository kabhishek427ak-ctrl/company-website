
import Link from "next/link";
import FeaturedBlogs from "@/components/FeaturedBlogs";

const highlights = [
  {
    icon: "💻",
    title: "Web Development",
    description: "Fast, scalable and modern websites for your business.",
  },
  {
    icon: "🎨",
    title: "UI/UX Design",
    description: "Beautiful and intuitive experiences your users will love.",
  },
  {
    icon: "📈",
    title: "Digital Marketing",
    description: "Smart digital strategies to grow your business.",
  },
];

export default function Home() {
  return (
    <div className="bg-white text-gray-900 dark:bg-gray-950 dark:text-white">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-100 px-6 py-24 dark:from-gray-900 dark:via-gray-950 dark:to-blue-950 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">

            <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300">
              Digital Innovation Agency
            </span>

            <h1 className="mt-8 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-7xl">
              We build digital experiences that{" "}
              <span className="text-blue-600 dark:text-blue-400">
                move businesses forward.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-300">
              From web development to digital strategy, we transform
              ambitious ideas into meaningful digital products that
              help businesses grow.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/services"
                className="rounded-lg bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Explore Our Services →
              </Link>

              <Link
                href="/contact"
                className="rounded-lg border border-gray-300 px-7 py-3.5 font-semibold transition hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
              >
                Let's Talk
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Services Highlights */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 max-w-2xl">
            <p className="font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              What We Do
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Solutions built for your success
            </h2>

            <p className="mt-4 text-gray-600 dark:text-gray-400">
              We combine technology, creativity and strategy to
              deliver digital solutions.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {highlights.map((service) => (
              <div
                key={service.title}
                className="group rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900 dark:hover:border-blue-700"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-3xl dark:bg-blue-950">
                  {service.icon}
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {service.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600 dark:text-gray-400">
                  {service.description}
                </p>

                <Link
                  href="/services"
                  className="mt-6 inline-block font-semibold text-blue-600 transition group-hover:translate-x-1 dark:text-blue-400"
                >
                  Learn More →
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              View All Services →
            </Link>
          </div>

        </div>
      </section>

      {/* Blog Section - Existing Strapi Integration */}
      <section className="border-t border-gray-100 bg-gray-50 px-6 py-20 dark:border-gray-800 dark:bg-gray-900/50">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                Our Blog
              </p>

              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Latest Insights & Articles
              </h2>

              <p className="mt-3 text-gray-600 dark:text-gray-400">
                Explore ideas, insights and the latest technology trends.
              </p>
            </div>

            <Link
              href="/blog"
              className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              View All Articles →
            </Link>
          </div>

          <FeaturedBlogs />

        </div>
      </section>

      {/* Call to Action */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl rounded-3xl bg-blue-600 px-8 py-16 text-center text-white shadow-xl shadow-blue-600/20 md:px-16">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Have a project in mind?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-blue-100">
            Let's turn your ideas into something extraordinary.
            Get in touch with our team today.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-block rounded-lg bg-white px-8 py-3.5 font-semibold text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50"
          >
            Contact Us →
          </Link>
        </div>
      </section>

    </div>
  );
}
