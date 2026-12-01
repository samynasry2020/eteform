import type { SiteLocale } from "@/lib/locale";
import { getGoogleBusinessReviews } from "@/server/services/google-business-reviews";

function Stars({ rating, label }: { rating: number; label: string }) {
  const filled = Math.round(rating);
  return (
    <span className="ukf-review-stars" role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, index) => (
        <span
          key={index}
          className={index < filled ? "is-on" : "is-off"}
          aria-hidden="true"
        >
          *
        </span>
      ))}
    </span>
  );
}

function formatReviewDate(iso: string | null | undefined, locale: SiteLocale) {
  if (!iso) return null;
  return new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "ar", {
    day: "numeric",
    month: "long",
    year: "numeric",
    numberingSystem: "latn",
  }).format(new Date(iso));
}

/** Static unique Google reviews — no marquee duplication in HTML. */
export async function UkFormationReviews({ locale }: { locale: SiteLocale }) {
  const outOf = locale === "en" ? "out of 5" : "من 5";
  const data = await getGoogleBusinessReviews(locale);
  if (!data || data.reviews.length === 0) {
    return (
      <p className="ukf-section-lead">
        {locale === "en"
          ? "Verified Google reviews appear here when available."
          : "تظهر هنا تقييمات Google الموثقة عند توفرها."}
      </p>
    );
  }

  const reviews = data.reviews.slice(0, 6);

  return (
    <div className="ukf-reviews">
      {data.rating != null ? (
        <p className="ukf-review-score">
          <strong>
            {data.rating.toLocaleString(locale === "en" ? "en-GB" : "ar", {
              minimumFractionDigits: 1,
              maximumFractionDigits: 1,
              numberingSystem: "latn",
            })}
          </strong>
          <Stars rating={data.rating} label={`${data.rating} ${outOf}`} />
        </p>
      ) : null}
      <ul className="ukf-review-list">
        {reviews.map((review, index) => {
          const dateLabel = formatReviewDate(review.publishedAt, locale);
          return (
            <li key={`review-${index}-${review.author}`}>
              <p className="ukf-review-author">{review.author}</p>
              <Stars rating={review.rating} label={`${review.rating} ${outOf}`} />
              {dateLabel ? <p className="ukf-review-date">{dateLabel}</p> : null}
              {review.text ? <p className="ukf-review-text">{review.text}</p> : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
