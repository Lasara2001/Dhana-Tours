import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FaStar, FaQuoteLeft, FaWhatsapp } from 'react-icons/fa'
import { reviews } from '../data/reviews'
import { whatsappLink } from '../config/site'

const LONG_TEXT = 260

function Stars({ rating }) {
    const { t } = useTranslation()

    return (
        <div className="flex gap-1 text-gold-dark" aria-label={t('reviews.starsLabel', { rating })}>
            {[1, 2, 3, 4, 5].map((star) => (
                <FaStar key={star} className={star <= rating ? '' : 'text-navy/15'} />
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
        <article className="group reveal-stagger relative flex h-full flex-col overflow-hidden rounded-3xl border border-navy/5 bg-cream p-6 text-navy shadow-lg transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-2xl">
            <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold-dark via-gold to-gold-light" />

            <div className="flex items-center justify-between gap-4 border-b border-navy/10 pb-4">
                <div>
                    <Stars rating={review.rating} />
                </div>
                <span className="font-heading text-4xl font-bold leading-none text-gold/40" aria-hidden="true">
                    ”
                </span>
            </div>

            <div className="reveal-stagger flex-1 pt-5">
                <FaQuoteLeft className="text-lg text-gold-dark/50" />
                <p
                    className={`mt-3 whitespace-pre-line text-sm leading-relaxed text-navy/80 ${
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
                        className="mt-2 text-xs font-semibold text-gold-dark hover:underline"
                    >
                        {expanded ? t('reviews.showLess') : t('reviews.readMore')}
                    </button>
                )}

                {isTranslated && (
                    <p className="mt-2 text-xs italic text-navy/55">
                        {t('reviews.translatedFrom', {
                            language: t(`reviews.languages.${review.translatedFrom}`, {
                                defaultValue: review.translatedFrom,
                            }),
                        })}
                    </p>
                )}
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-navy/10 pt-4">
                <div className="min-w-0">
                    <p className="truncate font-semibold text-navy">{review.name}</p>
                    {(review.country || review.date) && (
                        <p className="mt-1 truncate text-xs text-navy/55">
                            {[review.country, review.date].filter(Boolean).join(' · ')}
                        </p>
                    )}
                </div>
                <span className="shrink-0 rounded-full bg-gold/20 px-3 py-1 text-xs font-bold text-gold-dark">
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
        <section id="reviews" className="relative overflow-hidden bg-navy py-16 md:py-24">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-40 top-12 h-80 w-80 rounded-full bg-gold/5 blur-3xl"
            />
            <div className="relative mx-auto max-w-7xl px-4 md:px-8">
                <div
                    className="grid gap-8 text-center lg:grid-cols-[1fr_auto] lg:items-end lg:text-left"
                    data-reveal
                >
                    <div className="reveal-stagger">
                        <p className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold lg:justify-start">
                            <span className="h-px w-8 bg-gold" />
                            {t('reviews.tag')}
                        </p>
                        <h2 className="mt-4 font-heading text-3xl font-bold md:text-5xl">
                            {t('reviews.title')}
                        </h2>
                    </div>

                    {reviews.length > 0 && (
                        <div
                            className="mx-auto flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 shadow-lg backdrop-blur-sm lg:mx-0"
                            data-reveal
                        >
                            <span className="font-heading text-4xl font-bold text-gold">
                                {averageRating}
                            </span>
                            <div className="text-left">
                                <Stars rating={Math.round(Number(averageRating))} />
                                <span className="mt-1 block text-sm text-white/65">
                                    {t('reviews.guestReviews')}
                                </span>
                            </div>
                        </div>
                    )}
                </div>

                {reviews.length > 0 ? (
                    <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {reviews.map((review, index) => (
                            <div
                                key={review.id}
                                data-reveal
                                style={{ transitionDelay: `${index * 80}ms` }}
                            >
                                <ReviewCard review={review} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div
                        className="mx-auto mt-12 max-w-2xl rounded-2xl border border-white/10 bg-navy-light p-8 text-center"
                        data-reveal
                    >
                        <p className="text-white/85">{t('reviews.emptyText')}</p>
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
