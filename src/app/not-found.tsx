import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-20 lg:py-32">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="font-heading font-bold text-3xl text-primary-600">
            404
          </span>
        </div>
        <h1 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-4">
          Page Not Found
        </h1>
        <p className="text-gray-600 text-lg mb-8">
          Sorry, the page you&apos;re looking for doesn&apos;t exist or has been
          moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-md transition-colors"
          >
            Go Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-3 border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white font-semibold rounded-md transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
