import type { Review } from "@/data/reviews";
import { siteConfig } from "@/data/site";

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100 flex flex-col min-w-[300px] max-w-[380px]">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-heading font-bold text-sm">
          {review.name.charAt(0)}
        </div>
        <div>
          <div className="font-semibold text-sm text-gray-900">
            {review.name}
          </div>
          <div className="flex items-center gap-1">
            {[...Array(review.rating)].map((_, i) => (
              <svg key={i} className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        </div>
      </div>
      <p className="text-gray-600 text-sm leading-relaxed flex-1">
        &ldquo;{review.text}&rdquo;
      </p>
      <div className="mt-3 pt-3 border-t border-gray-100">
        <a href={siteConfig.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-gray-400 hover:text-primary-600 transition-colors">via {review.source}</a>
      </div>
    </div>
  );
}
