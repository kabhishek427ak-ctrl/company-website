import Link from "next/link";
import Image from "next/image";

type ServiceCardProps = {
  title: string;
  description: string;
  price: string;
  slug: string;
  image?: string;
};

export default function ServiceCard(
    { title, description, price, slug, image }: ServiceCardProps
) {
    return (
    <div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-xl p-6">
      <h2 className="text-xl font-bold text-gray-800">
        {title}
      </h2>

      {image && (
        <Image
          src={image}
          alt={title}
          width={600}
          height={400}
          unoptimized
          className="w-full h-48 object-cover"
        />
      )}

      <p className="text-gray-600 dark:text-gray-300">
        {description}
      </p>

      <p className="text-gray-600 dark:text-gray-300">
        Starting at {price}
      </p>

      <Link
        href={`/services/${slug}`}
        className="inline-block bg-black text-white px-4 py-2 rounded"
      >
        View Details
      </Link>
    </div>
  );
}