"use client";

import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function About() {
  const router = useRouter();

  return (
    <div>

      <button onClick={() => router.push('/contact')}>Contact Us</button>
      <button onClick={() => router.back()}>Go Back</button>
      <h1>About Us</h1>
      <p>Welcome to our company website. We are dedicated to providing the best services to our clients.</p>

      <Link
        href="/team"
        className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg"
      >
        Meet Our Team
      </Link>
    </div>
  );
}