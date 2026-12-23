import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="wrap section not-found">
      <h1>We couldn&apos;t find that page</h1>
      <p>The link may be out of date. Every course and lesson is listed on the courses page.</p>
      <Link href="/courses" className="btn">
        Browse courses
      </Link>
    </main>
  );
}
