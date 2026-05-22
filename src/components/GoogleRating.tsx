import Image from "next/image";
import { siteConfig } from "@/data/site";

export function GoogleRating() {
  const rating = siteConfig.googleRating;
  const fullStars = Math.floor(rating);
  const hasPartial = rating % 1 > 0;
  const partialPercent = Math.round((rating % 1) * 100);

  return (
    <a href={siteConfig.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-md hover:shadow-lg transition-shadow">
      <div className="flex items-center gap-1">
        <span className="text-sm font-semibold text-gray-800">
          {rating.toFixed(1)}
        </span>
        <div className="flex">
          {[...Array(5)].map((_, i) => {
            if (i < fullStars) {
              return (
                <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              );
            }
            if (i === fullStars && hasPartial) {
              return (
                <svg key={i} className="w-4 h-4" viewBox="0 0 20 20">
                  <defs>
                    <linearGradient id="partialStar">
                      <stop offset={`${partialPercent}%`} stopColor="#fbbf24" />
                      <stop offset={`${partialPercent}%`} stopColor="#d1d5db" />
                    </linearGradient>
                  </defs>
                  <path fill="url(#partialStar)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              );
            }
            return (
              <svg key={i} className="w-4 h-4 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            );
          })}
        </div>
      </div>
      <Image
        src="/assets/images/misc/google-logo.png"
        alt="Google"
        width={60}
        height={25}
        className="h-5 w-auto"
      />
    </a>
  );
}
