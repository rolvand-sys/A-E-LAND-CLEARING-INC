import { Mail, MapPin, Phone, Quote, ShieldCheck, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=7040+Seminole+Pratt+Whitney+Rd+Suite+25-157+Loxahatchee+FL+33470';

export function ReviewsSection() {
  const { language } = useLanguage();
  const { cms } = useCms();
  const sec = cms.sections.reviews;
  const biz = cms.business;
  const reviews = cms.reviews || [];

  const hasReviews = reviews.length > 0;
  const reviewCount = biz.googleReviewCount || reviews.length;
  const rating = biz.googleRating || 5.0;

  return (
    <section
      id="reviews"
      className="wood-grain-band text-[#F4F4F5] py-16 sm:py-22 border-b border-[#A1A1AA]/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-sm font-semibold text-[#FCA5A5]">
              {sec.kicker[language]}
            </p>
            <h2
              className="font-display font-bold uppercase text-4xl sm:text-5xl tracking-tight text-white leading-[1.04]"
              style={{ textWrap: 'balance' }}
            >
              {sec.title[language]}
            </h2>
            <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
              {sec.subtitle[language]}
            </p>
          </div>

          {hasReviews ? (
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 bg-[var(--cv-dark-card)] border border-[#A1A1AA]/25 rounded-xl px-5 py-4 shrink-0">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-3xl text-white leading-none tabular-nums">
                    {rating.toFixed(1)}
                  </span>
                  <div
                    className="flex items-center gap-0.5 text-[#F00606]"
                    aria-label={`${rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < Math.round(rating) ? 'fill-current' : 'text-white/30'}`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-xs font-mono text-[#A1A1AA]">
                  {language === 'es'
                    ? `${reviewCount} reseñas destacadas en Google`
                    : `${reviewCount} featured Google reviews`}
                </p>
              </div>
              <a
                href={biz.phoneHref}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white px-4 py-2.5 text-xs font-bold transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="font-mono tabular-nums">{biz.phone}</span>
              </a>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={biz.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span className="font-mono tabular-nums">{biz.phone}</span>
              </a>
              <a
                href={`mailto:${biz.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#A1A1AA]/35 hover:border-[#F00606] bg-white/5 hover:bg-white/10 text-white px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4 text-[#FCA5A5]" aria-hidden="true" />
                <span>{language === 'es' ? 'Solicitar Referencias' : 'Request References'}</span>
              </a>
            </div>
          )}
        </div>

        {hasReviews ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {reviews.map((review) => {
                const text = language === 'es' ? review.textEs : review.textEn;
                const safeRating = Math.min(5, Math.max(1, Math.round(review.rating || 5)));

                return (
                  <article
                    key={review.id}
                    className="bg-[var(--cv-dark-card)]/95 border border-[#A1A1AA]/20 hover:border-[#F00606]/65 rounded-xl p-5 flex flex-col justify-between gap-4 shadow-sm transition-colors"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className="flex items-center gap-0.5 text-[#F00606]"
                          aria-label={`${safeRating} out of 5 stars`}
                        >
                          {Array.from({ length: safeRating }).map((_, idx) => (
                            <Star key={idx} className="w-4 h-4 fill-current" aria-hidden="true" />
                          ))}
                        </div>
                        <Quote className="w-4 h-4 text-[#A1A1AA]/65 shrink-0" aria-hidden="true" />
                      </div>

                      <p className="text-sm text-[#F4F4F5]/92 leading-relaxed">
                        “{text}”
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-[#A1A1AA]/15">
                      <div className="flex items-end justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-semibold text-sm text-white truncate">
                            {review.author}
                          </p>
                          <p className="text-xs text-[#A1A1AA] truncate">
                            {review.location}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-xs sm:text-sm text-[#D4D4D8] text-center">
              <p>{sec.leaveReviewNote[language]}</p>
            </div>
          </>
        ) : (
          <div className="rounded-xl border border-[#A1A1AA]/25 bg-[var(--cv-dark-card)]/95 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-11 h-11 rounded-lg bg-[var(--cv-primary)]/25 text-[#FCA5A5] border border-[#F00606]/40 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display font-bold uppercase text-xl sm:text-2xl text-white">
                  {language === 'es'
                    ? 'Referencias residenciales, comerciales y gubernamentales a solicitud'
                    : 'Residential, commercial & governmental references available upon request'}
                </h3>
                <p className="text-sm text-[#D4D4D8] leading-relaxed">
                  {language === 'es'
                    ? 'Operando como empresa familiar desde el 2000 y certificada SBE en Florida. Contáctanos para referencias verificables de proyectos similares en tu área.'
                    : 'Family-owned and operated since 2000 and SBE Certified in Florida. Reach out for verifiable references from similar projects across Palm Beach County & statewide Florida.'}
                </p>
              </div>
            </div>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#FCA5A5] hover:text-white transition-colors shrink-0"
            >
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Est. 2000 · Loxahatchee, FL</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
