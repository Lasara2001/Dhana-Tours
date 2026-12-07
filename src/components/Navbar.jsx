import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import { FaBars, FaTimes, FaWhatsapp } from 'react-icons/fa'
import { whatsappLink } from '../config/site'
import LanguageSwitcher from './LanguageSwitcher'

const links = [
    { key: 'home', href: '#home' },
    { key: 'services', href: '/services' },
    { key: 'packages', href: '#packages' },
    { key: 'reservations', href: '#reservations' },
    { key: 'about', href: '#about' },
    { key: 'reviews', href: '#reviews' },
    { key: 'contact', href: '#contact' },
]

function FloatingWhatsApp({ href, label }) {
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const hero = document.getElementById('home')
        const footer = document.querySelector('footer')
        if (!hero || !('IntersectionObserver' in window)) return undefined

        const observer = new IntersectionObserver((entries) => {
            const heroVisible = entries.some((entry) => entry.target === hero && entry.isIntersecting)
            const footerVisible = entries.some((entry) => entry.target === footer && entry.isIntersecting)
            if (heroVisible || footerVisible) {
                setVisible(false)
            } else if (entries.some((entry) => entry.target === hero || entry.target === footer)) {
                setVisible(true)
            }
        }, { threshold: 0.1 })

        observer.observe(hero)
        if (footer) observer.observe(footer)

        return () => observer.disconnect()
    }, [])

    if (!visible) return null

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="fixed bottom-5 left-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-emerald-700/85 text-white shadow-xl shadow-black/30 backdrop-blur-md transition hover:-translate-y-1 hover:bg-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
        >
            <FaWhatsapp aria-hidden="true" className="text-2xl" />
        </a>
    )
}

function Navbar() {
    const { t } = useTranslation()
    const location = useLocation()
    const isServicesPage = location.pathname === '/services'
    const [menuOpen, setMenuOpen] = useState(false)
    const [active, setActive] = useState(() => (
        window.location.pathname === '/services'
            ? '/services'
            : window.location.hash || '#home'
    ))

    const getLinkHref = (link) => {
        if (link.key === 'services') return link.href
        return isServicesPage ? `/${link.href}` : link.href
    }

    const handleLinkClick = (href) => {
        setActive(href)
        setMenuOpen(false)
    }

    // Keep WhatsApp inquiries in English for the business owner.
    const whatsappHref = whatsappLink('Hello Dhana Tours, I would like to make an inquiry.')

    return (
        <>
            <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#0A192F]/90 shadow-lg shadow-black/10 backdrop-blur-xl">
                <nav className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-2 px-4 md:h-20 md:px-8 xl:gap-4">
                    <a href={isServicesPage ? '/#home' : '#home'} className="group flex shrink-0 items-center gap-2 whitespace-nowrap">
                        <img
                            src="/images/logo.jpg"
                            alt={t('nav.logoAlt')}
                            className="h-12 w-12 rounded-full object-cover transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105 md:h-14 md:w-14"
                        />
                        <span className="hidden font-heading text-lg font-semibold tracking-wide text-amber-400 min-[500px]:inline md:text-xl">
                            {t('nav.brand')}
                        </span>
                    </a>

                    <ul className="hidden shrink-0 items-center gap-7 xl:flex 2xl:gap-10">
                        {links.map((link) => {
                            const href = getLinkHref(link)

                            return (
                            <li key={link.href}>
                                <a
                                    href={href}
                                    onClick={() => handleLinkClick(href)}
                                    className={`whitespace-nowrap border-b-2 pb-1 text-sm transition-colors duration-300 hover:text-amber-300 ${
                                    active === href || (isServicesPage && link.key === 'services')
                                            ? 'border-amber-400 text-amber-300'
                                            : 'border-transparent text-white'
                                    }`}
                                >
                                    {t(`nav.${link.key}`)}
                                </a>
                            </li>
                            )
                        })}
                    </ul>

                    <div className="flex shrink-0 items-center gap-2 xl:mr-10 xl:gap-3">
                        <LanguageSwitcher />
                        <a
                            href={isServicesPage ? '/#reservations' : '#reservations'}
                            onClick={() => handleLinkClick(isServicesPage ? '/#reservations' : '#reservations')}
                            className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-linear-to-br from-[#D4AF37] to-[#F59E0B] px-4 py-2.5 text-xs font-bold text-[#0A192F] shadow-lg shadow-amber-500/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-amber-400/40 sm:px-5 sm:text-sm"
                        >
                            {t('nav.bookNow')}
                        </a>
                        <button
                            type="button"
                            className="text-2xl text-amber-400 xl:hidden"
                            onClick={() => setMenuOpen((open) => !open)}
                            aria-label={t('nav.toggleMenu')}
                            aria-expanded={menuOpen}
                        >
                            {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
                        </button>
                    </div>
                </nav>

                {menuOpen && (
                    <div className="border-t border-white/10 bg-[#0A192F] px-4 pb-6 xl:hidden">
                        <ul className="flex flex-col gap-1 pt-2">
                            {links.map((link) => {
                                const href = getLinkHref(link)

                                return (
                                <li key={link.href}>
                                    <a
                                        href={href}
                                        onClick={() => handleLinkClick(href)}
                                        className={`block whitespace-nowrap rounded-lg px-3 py-3 ${
                                            active === href || (isServicesPage && link.key === 'services')
                                                ? 'bg-white/5 text-amber-300'
                                                : 'text-white'
                                        }`}
                                    >
                                        {t(`nav.${link.key}`)}
                                    </a>
                                </li>
                                )
                            })}
                        </ul>
                    </div>
                )}
            </header>

            <FloatingWhatsApp href={whatsappHref} label={t('nav.whatsappQuickChat')} />
        </>
    )
}

export default Navbar
