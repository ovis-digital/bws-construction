interface ServiceFeatureProps {
  title: string;
  description: string;
  features: string[];
  imageUrl?: string;
  reversed?: boolean;
}

export function ServiceFeature({
  title,
  description,
  features,
  imageUrl,
  reversed = false,
}: ServiceFeatureProps) {
  return (
    <section className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${reversed ? "lg:direction-rtl" : ""}`}
        >
          {/* Image */}
          <div className={`${reversed ? "lg:order-2" : ""}`}>
            <div className="bg-primary-100 rounded-lg overflow-hidden aspect-[4/3]">
              {imageUrl ? (
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${imageUrl})` }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-primary-300">
                  <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
            </div>
          </div>

          {/* Content */}
          <div className={`${reversed ? "lg:order-1" : ""}`}>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-gray-900 mb-4">
              {title}
            </h2>
            <p className="text-gray-600 text-base leading-relaxed mb-6">
              {description}
            </p>
            <ul className="space-y-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-700 text-sm">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
