import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
    FaArrowRight,
    FaHeadset,
    FaLeaf,
    FaMapMarkerAlt,
    FaPause,
    FaPlay,
    FaShieldAlt,
    FaUserTie,
} from 'react-icons/fa'
import { HERO_SLIDES } from '../data/heroSlides'

const FALLBACK_IMAGE = '/images/hero.webp'

const features = [
    { icon: FaShieldAlt, key: 'safe' },
    { icon: FaUserTie, key: 'driver' },
    { icon: FaLeaf, key: 'packages' },
    { icon: FaHeadset, key: 'insured' },
]
function HeroBackgroundImage({ image, slide, animationClass, fetchPriority, onLoad, onError }) {
    const positionStyle = {
        '--hero-object-position-desktop': slide.objectPosition ?? '50% 45%',
        '--hero-object-position-mobile': slide.objectPositionMobile ?? slide.objectPosition ?? '50% 45%',
    }

    if (slide.fit === 'contain-blur') {
        return (
            <div
                className={`hero-background hero-background-contain ${animationClass}`}
                style={{
                    ...positionStyle,
                    '--hero-blur-image': `url("${image}")`,
                }}
                aria-hidden="true"
            >
                <div className="hero-background-blur" />
                <img
                    src={image}
                    alt=""
                    fetchPriority={fetchPriority}
                    loading="eager"
                    onLoad={onLoad}
                    onError={onError}
                    className="hero-background-contained"
                />
            </div>
        )
    }

    return (
        <img
            src={image}
            alt=""
            fetchPriority={fetchPriority}
            loading="eager"
            onLoad={onLoad}
            onError={onError}
            style={positionStyle}
            className={`hero-background ${animationClass}`}
        />
    )
}

function MobileSlidePicker({ t, currentIndex, onSelect, isPaused, onTogglePause }) {
    return (
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 lg:hidden">
            <span key={HERO_SLIDES[currentIndex].id} className="hero-slide-copy hero-slide-copy-title text-sm font-medium text-white/90">
                {t(HERO_SLIDES[currentIndex].title)}
            </span>
            <div className="flex items-center gap-1.5" role="group" aria-label={t('hero.featuredDestination')}>
                {HERO_SLIDES.map((slide, index) => (
                    <button
                        key={slide.id}
                        type="button"
                        aria-label={t('hero.slideSelector', { destination: t(slide.title) })}
                        aria-current={index === currentIndex ? 'true' : undefined}
                        onClick={() => onSelect(index)}
                        className={`h-2 rounded-full transition-all ${
                            index === currentIndex ? 'w-5 bg-amber-400' : 'w-2 bg-white/50 hover:bg-white'
                        }`}
                    />
                ))}
            </div>
            <button
                type="button"
                onClick={onTogglePause}
                aria-label={t(isPaused ? 'hero.playSlideshow' : 'hero.pauseSlideshow')}
                aria-pressed={isPaused}
                className="rounded-full p-1.5 text-white/80 transition hover:bg-white/10 hover:text-white"
            >
                {isPaused ? <FaPlay aria-hidden="true" /> : <FaPause aria-hidden="true" />}
            </button>
        </div>
    )
}

function DestinationCard({ t, currentIndex, isPaused, onSelect, onTogglePause }) {
    const slide = HERO_SLIDES[currentIndex]

    return (
        <aside className="hidden min-h-96 flex-col justify-between rounded-2xl border border-amber-400/30 bg-white/5 p-5 shadow-2xl backdrop-blur-md lg:flex xl:min-h-[25rem] xl:p-6">
            <div className="flex items-start justify-between gap-4">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-amber-300">
                    <FaMapMarkerAlt aria-hidden="true" className="text-amber-400" />
                    {t('hero.featuredDestination')}
                </p>
                <span
                    key={slide.id}
                    className="hero-slide-copy shrink-0 rounded-full border border-white/20 px-3 py-1 text-xs font-medium text-white/80"
                >
                    {t('hero.slideCounter', {
                        current: String(currentIndex + 1).padStart(2, '0'),
                        total: String(HERO_SLIDES.length).padStart(2, '0'),
                    })}
                </span>
            </div>

            <p
                key={`${slide.id}-location`}
                className="hero-slide-copy mt-6 text-xs font-medium uppercase tracking-[0.14em] text-amber-200/80"
            >
                {t(slide.location)}
            </p>
            <h2
                key={`${slide.id}-title`}
                className="hero-slide-copy hero-slide-copy-title mt-3 font-heading text-3xl font-semibold leading-tight text-white xl:text-4xl"
            >
                {t(slide.title)}
            </h2>
            <p
                key={`${slide.id}-tagline`}
                className="hero-slide-copy hero-slide-copy-detail mt-4 line-clamp-1 text-sm leading-relaxed text-white/80"
            >
                {t(slide.tagline)}
            </p>

            <div className="mt-6 flex items-center gap-2" role="group" aria-label={t('hero.featuredDestination')}>
                {HERO_SLIDES.map((destination, index) => (
                    <button
                        key={destination.id}
                        type="button"
                        onClick={() => onSelect(index)}
                        aria-label={t('hero.slideSelector', { destination: t(destination.title) })}
                        aria-current={index === currentIndex ? 'true' : undefined}
                        className={`relative h-12 min-w-0 flex-1 overflow-hidden rounded-lg border transition ${
                            index === currentIndex
                                ? 'border-amber-300 ring-2 ring-amber-400/70 shadow-[0_0_16px_rgba(245,158,11,0.35)]'
                                : 'border-white/20 hover:border-white/60'
                        }`}
                    >
                        <img
                            src={destination.image}
                            alt={t(destination.title)}
                            loading="lazy"
                            style={{ objectPosition: destination.objectPosition ?? '50% 50%' }}
                            className={`h-full w-full ${
                                destination.fit === 'contain-blur'
                                    ? 'bg-[#0A192F] object-contain'
                                    : 'object-cover'
                            }`}
                        />
                    </button>
                ))}
            </div>

            <button
                type="button"
                onClick={onTogglePause}
                aria-label={t(isPaused ? 'hero.playSlideshow' : 'hero.pauseSlideshow')}
                aria-pressed={isPaused}
                className="mt-6 inline-flex items-center gap-2 text-sm text-white/80 transition hover:text-amber-300"
            >
                {isPaused ? <FaPlay aria-hidden="true" /> : <FaPause aria-hidden="true" />}
                {t(isPaused ? 'hero.playSlideshow' : 'hero.pauseSlideshow')}
            </button>

        </aside>
    )
}

function TrustBar({ t }) {
    return (
        <div className="relative z-20 w-full border-t border-amber-400/25 bg-[#0A192F]/80 backdrop-blur-md">
            <ul className="mx-auto grid max-w-[90rem] grid-cols-2 gap-px bg-amber-400/25 md:grid-cols-4">
                {features.map(({ icon: Icon, key }) => (
                    <li
                        key={key}
                        className="hero-feature flex min-h-12 items-center gap-2 bg-[#0A192F]/90 px-3 py-2 sm:gap-3 sm:px-5 md:min-h-16"
                    >
                        <Icon aria-hidden="true" className="shrink-0 text-lg text-amber-400 sm:text-xl" />
                        <span className="text-xs leading-tight text-white/90 sm:text-sm">
                            {t(`hero.features.${key}`)}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    )
}

function Hero({ onBook }) {
    const { t } = useTranslation()
    const [currentIndex, setCurrentIndex] = useState(0)
    const [previousSlide, setPreviousSlide] = useState(null)
    const [nextIndex, setNextIndex] = useState(null)
    const [usingFallback, setUsingFallback] = useState(false)
    const [imageVisible, setImageVisible] = useState(true)
    const [isPaused, setIsPaused] = useState(false)
    const [isHovered, setIsHovered] = useState(false)
    const [isFocused, setIsFocused] = useState(false)
    const [reducedMotion, setReducedMotion] = useState(
        () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    )
    const currentIndexRef = useRef(0)
    const imageLoads = useRef(new Map())
    const previousTimer = useRef(null)

    const loadSlide = useCallback((index) => {
        const existingLoad = imageLoads.current.get(index)
        if (existingLoad) return existingLoad

        const loadPromise = new Promise((resolve) => {
            const image = new Image()
            image.onload = () => {
                resolve(true)
            }
            image.onerror = () => resolve(false)
            image.src = HERO_SLIDES[index].image
        })

        imageLoads.current.set(index, loadPromise)
        return loadPromise
    }, [])

    const findAvailableSlide = useCallback(async (startIndex, includeStart) => {
        const firstStep = includeStart ? 0 : 1

        for (let step = firstStep; step < HERO_SLIDES.length; step += 1) {
            const index = (startIndex + step) % HERO_SLIDES.length
            if (await loadSlide(index)) return index
        }

        return null
    }, [loadSlide])

    const showSlide = useCallback(async (requestedIndex) => {
        const availableIndex = await findAvailableSlide(requestedIndex, true)
        if (availableIndex === null || availableIndex === currentIndexRef.current) return

        const oldIndex = currentIndexRef.current
        const oldImage = oldIndex === 0 && usingFallback
            ? FALLBACK_IMAGE
            : HERO_SLIDES[oldIndex].image

        currentIndexRef.current = availableIndex
        setPreviousSlide({ index: oldIndex, image: oldImage })
        setCurrentIndex(availableIndex)
        setNextIndex(null)
        setUsingFallback(false)
        setImageVisible(true)

        window.clearTimeout(previousTimer.current)
        previousTimer.current = window.setTimeout(() => setPreviousSlide(null), 1250)
    }, [findAvailableSlide, usingFallback])

    useEffect(() => {
        let isCurrent = true

        if (reducedMotion) {
            return () => {
                isCurrent = false
            }
        }

        findAvailableSlide(currentIndex, false).then((index) => {
            if (isCurrent) setNextIndex(index)
        })

        return () => {
            isCurrent = false
        }
    }, [currentIndex, findAvailableSlide, reducedMotion])

    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
        const updateMotionPreference = (event) => setReducedMotion(event.matches)

        mediaQuery.addEventListener('change', updateMotionPreference)
        return () => mediaQuery.removeEventListener('change', updateMotionPreference)
    }, [])

    useEffect(() => () => window.clearTimeout(previousTimer.current), [])

    useEffect(() => {
        if (reducedMotion || isPaused || isHovered || isFocused) return undefined

        const interval = window.setInterval(() => {
            if (nextIndex !== null) showSlide(nextIndex)
        }, 5500)

        return () => window.clearInterval(interval)
    }, [isFocused, isHovered, isPaused, nextIndex, reducedMotion, showSlide])

    const handleCurrentImageLoad = () => {
        setImageVisible(true)
        if (!usingFallback) {
            imageLoads.current.set(currentIndex, Promise.resolve(true))
        }
    }

    const handleCurrentImageError = () => {
        if (currentIndex === 0 && !usingFallback) {
            setUsingFallback(true)
            return
        }

        imageLoads.current.set(currentIndex, Promise.resolve(false))
        setImageVisible(false)
        findAvailableSlide(currentIndex, false).then((index) => {
            if (index !== null) showSlide(index)
        })
    }

    const handleFocusLeave = (event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false)
    }

    const slide = HERO_SLIDES[currentIndex]
    const currentImage = currentIndex === 0 && usingFallback ? FALLBACK_IMAGE : slide.image
    const togglePause = () => setIsPaused((paused) => !paused)

    return (
        <section
            id="home"
            className="hero-scenic isolate relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-[#0A192F]"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocusCapture={() => setIsFocused(true)}
            onBlurCapture={handleFocusLeave}
        >
            <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
                {previousSlide && (
                    <HeroBackgroundImage
                        key={`previous-${previousSlide.index}`}
                        image={previousSlide.image}
                        slide={HERO_SLIDES[previousSlide.index]}
                        animationClass="hero-background-previous"
                    />
                )}
                {imageVisible && (
                    <HeroBackgroundImage
                        key={`current-${currentIndex}-${currentImage}`}
                        image={currentImage}
                        slide={slide}
                        animationClass={reducedMotion ? 'hero-background-static' : 'hero-background-current'}
                        fetchPriority={currentIndex === 0 ? 'high' : 'auto'}
                        onLoad={handleCurrentImageLoad}
                        onError={handleCurrentImageError}
                    />
                )}
                <div className="absolute inset-0 bg-linear-to-r from-[#071120]/85 via-[#071120]/55 to-[#071120]/20" />
                <div className="absolute inset-0 bg-linear-to-t from-[#071120]/45 via-transparent to-[#071120]/10" />
            </div>

            <div
                className="pointer-events-none absolute inset-2 z-30 rounded-xl border border-amber-400/20 sm:inset-4"
                aria-hidden="true"
            />

            <div className="relative z-10 mx-auto grid w-full max-w-[90rem] flex-1 items-center gap-8 px-6 pb-5 pt-20 sm:px-8 md:pt-24 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.78fr)] lg:gap-10 xl:gap-16">
                <div className="hero-copy max-w-3xl">
                    <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300 sm:text-sm">
                        <span className="h-px w-8 shrink-0 bg-amber-400" />
                        {t('hero.tagline')}
                        <span className="h-px w-8 shrink-0 bg-amber-400" />
                    </p>

                    <h1 className="mt-4 font-heading text-4xl font-semibold leading-[1.08] tracking-tight sm:mt-5 sm:text-5xl lg:text-7xl">
                        {t('hero.titleLead')}
                        <span className="text-amber-400 lg:block lg:whitespace-nowrap">
                            {t('hero.titleAccent')}
                        </span>
                    </h1>

                    <MobileSlidePicker
                        t={t}
                        currentIndex={currentIndex}
                        onSelect={showSlide}
                        isPaused={isPaused}
                        onTogglePause={togglePause}
                    />

                    <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:mt-6 sm:text-lg">
                        {t('hero.description')}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-3 sm:mt-8 sm:gap-4">
                        <a
                            href="#reservations"
                            onClick={() => onBook('taxi')}
                            className="inline-flex items-center gap-2 rounded-full bg-linear-to-br from-[#D4AF37] to-[#F59E0B] px-6 py-3 text-sm font-bold text-[#0A192F] shadow-lg shadow-amber-500/25 transition duration-300 hover:-translate-y-1 hover:shadow-amber-400/45 sm:px-7"
                        >
                            {t('hero.taxiBooking')}
                            <FaArrowRight aria-hidden="true" />
                        </a>
                        <a
                            href="#reservations"
                            onClick={() => onBook('tour')}
                            className="inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:text-[#0A192F] sm:px-7"
                        >
                            {t('hero.tourBooking')}
                            <FaArrowRight aria-hidden="true" />
                        </a>
                    </div>
                </div>

                <DestinationCard
                    t={t}
                    currentIndex={currentIndex}
                    isPaused={isPaused}
                    onSelect={showSlide}
                    onTogglePause={togglePause}
                />
            </div>

            <TrustBar t={t} />
        </section>
    )
}

export default Hero
