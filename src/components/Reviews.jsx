import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FaStar, FaQuoteLeft, FaWhatsapp } from 'react-icons/fa'
import { reviews } from '../data/reviews'
import { SITE, whatsappLink } from '../config/site'

const LONG_TEXT = 260

function Stars({ rating }) {
    const { t } = useTranslation()

    return (
        <div className="review-stars flex gap-1 text-[#E99A23]" aria-label={t('reviews.starsLabel', { rating })}>
            {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                    key={star}
                    className={`review-star ${star <= rating ? '' : 'text-[#DCE5DD]'}`}
                    style={{ '--review-star-delay': `${star * 55}ms` }}
                />
            ))}
        </div>
    )
}

function ReviewCard({ review }) {
    const { t, i18n } = useTranslation()
    const [expanded, setExpanded] = useState(false)

    const showOriginal = i18n.resolvedLanguage === 'ru' && review.textRu
    const text = showOriginal ? review.textRu : review.text
    const isTranslated = Boolean(review.translatedFrom) && !showOriginal
    const isLong = text.length > LONG_TEXT

    return (
        <article className="review-card group reveal-stagger relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 text-[#173B30]">

            <div className="flex items-center justify-between gap-4 border-b border-[#E8EEE9] pb-4">
                <div>
                    <Stars rating={review.rating} />
                </div>
                <span className="font-heading text-4xl font-bold leading-none text-[#D5E2D8]" aria-hidden="true">
                    ”
                </span>
            </div>

            <div className="reveal-stagger flex-1 pt-5">
                <FaQuoteLeft className="text-lg text-[#9BAF9F]" />
                <p
                    className={`mt-3 whitespace-pre-line text-sm leading-relaxed text-[#52665A] ${
                        isLong && !expanded ? 'line-clamp-6' : ''
                    }`}
                >
                    {text}
                </p>

                {isLong && (
                    <button
                        type="button"
                        onClick={() => setExpanded(!expanded)}
                        aria-expanded={expanded}
                        className="mt-2 text-xs font-semibold text-[#8A6A22] hover:underline"
                    >
                        {expanded ? t('reviews.showLess') : t('reviews.readMore')}
                    </button>
                )}

                {isTranslated && (
                    <p className="mt-2 text-xs italic text-[#75867B]">
                        {t('reviews.translatedFrom', {
                            language: t(`reviews.languages.${review.translatedFrom}`, {
                                defaultValue: review.translatedFrom,
                            }),
                        })}
                    </p>
                )}
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E8EEE9] pt-4">
                <div className="min-w-0">
                    <p className="truncate font-semibold text-[#173B30]">{review.name}</p>
                    {(review.country || review.date) && (
                        <p className="mt-1 truncate text-xs text-[#75867B]">
                            {[review.country, review.date].filter(Boolean).join(' · ')}
                        </p>
                    )}
                </div>
                <span className="shrink-0 rounded-full bg-[#F5F1E5] px-3 py-1 text-xs font-bold text-[#80651F]">
                    {review.rating.toFixed(1)} / 5
                </span>
            </div>
        </article>
    )
}

function Reviews() {
    const { t } = useTranslation()
    const averageRating = reviews.length
        ? (reviews.reduce((total, review) => total + review.rating, 0) / reviews.length).toFixed(1)
        : '0.0'

    const shareLink = whatsappLink(
        'Hello Dhana Tours, I would like to share my feedback about my trip.',
    )

    return (
        <section id="reviews" className="relative overflow-hidden bg-[#EFF5EF] py-16 text-[#173B30] md:py-24">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-40 top-12 h-80 w-80 rounded-full bg-[#DCE9DE]/70 blur-3xl"
            />
            <div className="relative mx-auto max-w-7xl px-4 md:px-8">
                <div
                    className="grid gap-8 text-center lg:grid-cols-[1fr_auto] lg:items-end lg:text-left"
                    data-reveal
                >
                    <div className="reveal-stagger">
                        <p className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#92722A] lg:justify-start">
                            <span className="h-px w-8 bg-[#B49A58]" />
                            {t('reviews.tag')}
                        </p>
                        <h2 className="mt-4 font-heading text-3xl font-bold text-[#173B30] md:text-5xl">
                            {t('reviews.title')}
                        </h2>
                    </div>

                    {reviews.length > 0 && (
                        <a
                            href={SITE.googleReviewsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={t('reviews.googleReviews')}
                            className="review-rating-card reveal-stagger mx-auto flex items-center gap-4 rounded-full border px-5 py-3 transition-colors hover:border-[#B49A58] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#92722A] lg:mx-0"
                            data-reveal
                        >
                            <span className="font-heading text-3xl font-bold text-[#173B30]">
                                {averageRating}
                            </span>
                            <div className="text-left">
                                <Stars rating={Math.round(Number(averageRating))} />
                                <span className="mt-1 block text-xs font-medium text-[#75867B]">
                                    {t('reviews.ratingLabel')}
                                </span>
                            </div>
                        </a>
                    )}
                </div>

                {reviews.length > 0 ? (
                    <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {reviews.map((review, index) => (
                            <div
                                key={review.id}
                                data-reveal
                                style={{
                                    transitionDelay: `${index * 80}ms`,
                                    '--review-card-delay': `${index * 80}ms`,
                                }}
                            >
                                <ReviewCard review={review} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div
                        className="review-empty-card mx-auto mt-12 max-w-2xl rounded-2xl border p-8 text-center"
                        data-reveal
                    >
                        <p className="text-[#52665A]">{t('reviews.emptyText')}</p>
                        <a
                            href={shareLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gold px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-gold-light"
                        >
                            <FaWhatsapp className="text-lg" />
                            {t('reviews.share')}
                        </a>
                    </div>
                )}
            </div>
        </section>
    )
}

export default Reviews
