import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
    FaRoute,
    FaShieldAlt,
    FaHeadset,
    FaEyeSlash,
    FaWhatsapp,
    FaIdCard,
    FaStar,
} from 'react-icons/fa'
import { SITE } from '../config/site'

// "key" points to the matching about.features entry in both locale files
const features = [
    { icon: FaIdCard, key: 'licensing' },
    { icon: FaRoute, key: 'itineraries' },
    { icon: FaShieldAlt, key: 'vehicles' },
    { icon: FaHeadset, key: 'support' },
    { icon: FaEyeSlash, key: 'noTraps' },
    { icon: FaWhatsapp, key: 'direct' },
]

// The numbers stay here (they don't change with language). Edit the values here.
const stats = [
    { key: 'safety', value: 100, suffix: '%' },
    { key: 'experience', value: 5, suffix: '+' },
]

function AnimatedStat({ value, suffix }) {
    const numberRef = useRef(null)
    const hasAnimated = useRef(false)
    const [reducedMotion, setReducedMotion] = useState(
        () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    )
    const [displayValue, setDisplayValue] = useState(() => (
        reducedMotion || !('IntersectionObserver' in window) ? value : 0
    ))

    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
        const updateMotionPreference = (event) => {
            setReducedMotion(event.matches)
            if (event.matches) {
                hasAnimated.current = true
                setDisplayValue(value)
            }
        }

        mediaQuery.addEventListener('change', updateMotionPreference)
        return () => mediaQuery.removeEventListener('change', updateMotionPreference)
    }, [value])

    useEffect(() => {
        if (reducedMotion) {
            hasAnimated.current = true
            return undefined
        }

        if (hasAnimated.current) return undefined

        if (!('IntersectionObserver' in window) || !numberRef.current) {
            hasAnimated.current = true
            return undefined
        }

        let frameId
        let startTime
        const observer = new IntersectionObserver((entries) => {
            if (!entries.some((entry) => entry.isIntersecting)) return

            observer.disconnect()
            hasAnimated.current = true

            const countUp = (time) => {
                if (startTime === undefined) startTime = time
                const progress = Math.min((time - startTime) / 1200, 1)
                const easedProgress = 1 - (1 - progress) ** 3

                setDisplayValue(Math.round(value * easedProgress))

                if (progress < 1) {
                    frameId = window.requestAnimationFrame(countUp)
                }
            }

            frameId = window.requestAnimationFrame(countUp)
        }, { threshold: 0.5 })

        observer.observe(numberRef.current)

        return () => {
            observer.disconnect()
            if (frameId !== undefined) window.cancelAnimationFrame(frameId)
        }
    }, [reducedMotion, value])

    return (
        <p
            ref={numberRef}
            className="stat-card-value font-heading text-2xl font-bold text-navy"
            aria-label={`${value}${suffix}`}
        >
            {displayValue}{suffix}
        </p>
    )
}

// One style for both badges on the photo: white card + gold icon tile.
// "position" says where it sits. "small" makes it more compact.
// If "href" is empty it is a plain box, not a link.
function FloatingBadge({ icon: Icon, position, href, small, children }) {
    const className = `absolute z-20 flex items-center rounded-xl bg-white shadow-lg ring-1 ring-black/5 ${small ? 'gap-2 px-2.5 py-1.5' : 'gap-3 px-3.5 py-2.5'
        } ${position}`

    const content = (
        <>
            <span
                className={`flex shrink-0 items-center justify-center rounded-lg bg-gold/30 text-gold-dark ${small ? 'h-7 w-7 text-sm' : 'h-9 w-9'
                    }`}
            >
                <Icon />
            </span>
            <div>{children}</div>
        </>
    )

    return href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
            {content}
        </a>
    ) : (
        <div className={className}>{content}</div>
    )
}

function About() {
    const { t } = useTranslation()

    return (
        <section id="about" className="bg-orange-50 py-16 md:py-24">
            <div className="mx-auto max-w-7xl px-4 md:px-8">
                {/* Photo + intro (items-start keeps both tops level) */}
                <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:items-start lg:gap-16">
                    {/* Photo with a gold frame behind it */}
                    <div className="relative mb-4 mr-4" data-reveal>
                        <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl border-2 border-gold-dark/50" />
                        <div className="relative z-10 h-64 overflow-hidden rounded-2xl bg-navy-light shadow-lg sm:h-72 lg:h-80">
                            <img
                                src="/images/about.webp"
                                alt={t('about.photoAlt')}
                                loading="lazy"
                                className="reveal-photo h-full w-full object-cover"
                                onError={(e) => {
                                    e.currentTarget.style.display = 'none'
                                }}
                            />
                        </div>

                        {/* Top-left badge: Google rating */}
                        <FloatingBadge
                            icon={FaStar}
                            position="-top-4 left-4 float-gentle"
                            href={SITE.googleReviewsUrl}
                        >
                            <p className="flex items-center gap-1.5 text-sm font-bold text-navy">
                                {SITE.googleRating}
                                <span className="flex gap-0.5 text-xs text-gold">
                                    {[1, 2, 3, 4, 5].map((n) => (
                                        <FaStar key={n} />
                                    ))}
                                </span>
                            </p>
                            <p className="text-xs text-gray-600">{t('about.googleReviews')}</p>
                        </FloatingBadge>

                        {/* Bottom-right badge: licensed and insured (small, so the car stays visible) */}
                        <FloatingBadge icon={FaIdCard} position="-bottom-3 right-4" small>
                            <p className="text-xs font-bold text-navy">{t('about.licensed')}</p>
                        </FloatingBadge>
                    </div>

                    {/* Intro text */}
                    <div className="reveal-stagger" data-reveal>
                        <h2 className="text-3xl font-bold leading-tight text-brand-blue md:text-4xl">
                            {t('about.title')}
                        </h2>
                        <div className="mt-4 h-1 w-16 rounded bg-gold" />
                        <p className="mt-5 leading-relaxed text-navy/80">{t('about.paragraph')}</p>

                        {/* Stat blocks */}
                        <div className="reveal-stagger mt-8 grid max-w-lg grid-cols-2 gap-4">
                            {stats.map(({ key, value, suffix }, index) => (
                                <div
                                    key={key}
                                    className="stat-card card-lift rounded-xl bg-gold/15 px-5 py-4 hover:bg-gold/25"
                                    style={{ transitionDelay: `${index * 100}ms` }}
                                >
                                    <AnimatedStat value={value} suffix={suffix} />
                                    <p className="mt-1 text-xs text-gray-600">
                                        {t(`about.stats.${key}`)}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Why choose us */}
                <h3 className="mt-20 text-center font-heading text-2xl font-semibold text-navy md:text-3xl" data-reveal>
                    {t('about.whyTitle')}
                </h3>

                <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map(({ icon: Icon, key }, index) => (
                        <li
                            key={key}
                            data-reveal
                            style={{ transitionDelay: `${index * 70}ms` }}
                            className="group card-lift reveal-stagger relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 hover:shadow-xl"
                        >
                            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-xl text-amber-600 transition duration-300 group-hover:bg-gold group-hover:text-navy">
                                <Icon />
                            </span>
                            <h4 className="mt-4 font-semibold text-navy">
                                {t(`about.features.${key}.title`)}
                            </h4>
                            <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                {t(`about.features.${key}.text`)}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default About