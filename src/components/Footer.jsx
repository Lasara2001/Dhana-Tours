import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import {
    FaFacebookF,
    FaInstagram,
    FaTripadvisor,
    FaTelegramPlane,
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaArrowRight,
    FaExternalLinkAlt,
} from 'react-icons/fa'
import { SITE } from '../config/site'

// "key" points to nav.home, nav.services ... (same texts as the Navbar)
const quickLinks = [
    { key: 'home', href: '#home' },
    { key: 'services', href: '#services' },
    { key: 'packages', href: '#packages' },
    { key: 'reservations', href: '#reservations' },
    { key: 'about', href: '#about' },
    { key: 'reviews', href: '#reviews' },
    { key: 'contact', href: '#contact' },
]

const socialIcons = {
    facebook: FaFacebookF,
    instagram: FaInstagram,
    tripadvisor: FaTripadvisor,
    telegram: FaTelegramPlane,
}

function formatSocialUrl(key, url) {
    if (!url) return '#'
    if (url.startsWith('http://') || url.startsWith('https://')) return url
    const lower = key.toLowerCase()
    if (lower === 'telegram') {
        return `https://t.me/${url.replace(/^@/, '')}`
    }
    if (lower === 'facebook') {
        return `https://web.facebook.com/profile.php?id=100090230626975, '')}`
    }
    if (lower === 'instagram') {
        return `https://instagram.com/${url.replace(/^@/, '')}`
    }
    return `https://${url}`
}

function Footer() {
    const { t } = useTranslation()
    const isServicesPage = useLocation().pathname === '/services'

    // Only show social icons that have a link
    const socials = Object.entries(SITE.socials).filter(([, url]) => url)
    const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapQuery)}`
    const contactItems = [
        {
            icon: FaMapMarkerAlt,
            label: t('footer.ourLocation'),
            value: t('contact.locationValue'),
            href: mapHref,
            external: true,
        },
        {
            icon: FaPhoneAlt,
            label: t('footer.phoneNumber'),
            value: SITE.phone,
            href: `tel:${SITE.phone.replace(/[^\d+]/g, '')}`,
        },
        {
            icon: FaEnvelope,
            label: t('footer.emailAddress'),
            value: SITE.email,
            href: `mailto:${SITE.email}`,
        },
    ]

    return (
        <footer
            id="contact"
            className="relative isolate scroll-mt-20 overflow-hidden border-t border-gold/20 bg-gradient-to-br from-navy-light via-navy to-navy"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-28 -z-10 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
            />
            <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-2 md:px-8 xl:grid-cols-4 xl:gap-7">
                {/* Brand */}
                <div className="min-w-0 reveal-stagger" data-reveal>
                    <a href={isServicesPage ? '/#home' : '#home'} className="group inline-flex items-center gap-3">
                        <img
                            src="/images/logo.jpg"
                            alt={`${SITE.name} logo`}
                            className="reveal-photo h-12 w-12 rounded-full object-cover shadow-lg transition duration-300 group-hover:rotate-6"
                        />
                        <span className="font-heading text-xl font-semibold tracking-wide text-gold transition-colors group-hover:text-gold-light">
                            {SITE.name.toUpperCase()}
                        </span>
                    </a>
                    <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">{t('hero.tagline')}</p>

                    {socials.length > 0 && (
                        <div className="mt-5 flex gap-3">
                            {socials.map(([key, url]) => {
                                const Icon = socialIcons[key.toLowerCase()]
                                if (!Icon) return null
                                return (
                                    <a
                                        key={key}
                                        href={formatSocialUrl(key, url)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={key}
                                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-gold transition duration-300 hover:-translate-y-1 hover:border-gold hover:bg-gold hover:text-navy"
                                    >
                                        <Icon />
                                    </a>
                                )
                            })}
                        </div>
                    )}
                </div>

                {/* Quick links */}
                <div className="min-w-0 reveal-stagger" data-reveal>
                    <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold">
                        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                        {t('footer.quickLinks')}
                    </h3>
                    <ul className="reveal-stagger mt-4 space-y-2.5 text-sm text-white/75">
                        {quickLinks.map((link) => (
                            <li key={link.href}>
                                <a
                                    href={link.key === 'services'
                                        ? '/services'
                                        : isServicesPage
                                            ? `/${link.href}`
                                            : link.href}
                                    className="group inline-flex items-center gap-2 transition-colors hover:text-gold"
                                >
                                    <FaArrowRight className="text-[10px] text-gold/0 transition-all group-hover:translate-x-1 group-hover:text-gold" />
                                    {t(`nav.${link.key}`)}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact */}
                <div className="min-w-0 reveal-stagger" data-reveal>
                    <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold">
                        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                        {t('footer.contactInfo')}
                    </h3>
                    <ul className="reveal-stagger mt-5 space-y-4">
                        {contactItems.map(({ icon: Icon, label, value, href, external }) => (
                            <li key={label} className="flex items-start gap-4">
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/20 bg-white/10 text-lg text-gold transition-colors duration-300 hover:border-gold/50 hover:bg-white/15">
                                    <Icon />
                                </span>
                                <div className="min-w-0 pt-0.5">
                                    <h4 className="font-semibold text-white">{label}</h4>
                                    <a
                                        href={href}
                                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                        className="mt-2 block break-words text-sm leading-6 text-white/70 transition-colors hover:text-gold"
                                    >
                                        {value}
                                    </a>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Map */}
                <div className="min-w-0 reveal-stagger" data-reveal>
                    <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold">
                        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                        {t('contact.location')}
                    </h3>
                    <div className="group relative mt-4 min-w-0 overflow-hidden rounded-2xl border border-white/15 bg-navy-light shadow-xl transition duration-300 hover:border-gold/40 hover:shadow-2xl">
                        <iframe
                            title={t('contact.mapTitle')}
                            src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="reveal-photo h-44 w-full border-0 transition-transform duration-700 group-hover:scale-105"
                            allowFullScreen
                        />
                    </div>
                    <a
                        href={mapHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group mt-3 inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-gold"
                    >
                        {t('contact.locationValue')}
                        <FaExternalLinkAlt className="text-[10px] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                </div>
            </div>

            <div
                className="relative border-t border-white/10 bg-black/10 px-4 py-5 text-center text-xs text-white/55"
                data-reveal
            >
                {t('footer.copyright', { year: new Date().getFullYear(), name: SITE.name })}
            </div>
        </footer>
    )
}

export default Footer
