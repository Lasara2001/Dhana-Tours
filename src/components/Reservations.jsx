import { useTranslation } from 'react-i18next'
import TaxiForm from './TaxiForm'
import TourForm from './TourForm'

const bookingTypes = ['taxi', 'tour']

function Reservations({ type, onTypeChange }) {
    const { t } = useTranslation()

    return (
        <section id="reservations" className="bg-cream pb-12 pt-8 md:pb-16 md:pt-12">
            <div className="mx-auto max-w-5xl px-4 md:px-8">
                <div className="text-center" data-reveal>
                    <p className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                        <span className="h-px w-8 bg-gold-dark" />
                        {t('reservations.tag')}
                        <span className="h-px w-8 bg-gold-dark" />
                    </p>
                    <h2 className="mt-2 font-heading text-3xl font-bold text-brand-blue md:text-5xl">
                        {t('reservations.title')}
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-navy/80">
                        {t('reservations.subtitle')}
                    </p>
                </div>

                <div
                    className="reveal-stagger mt-7 rounded-2xl border border-navy/10 bg-white p-4 shadow-xl sm:p-6 md:p-8"
                    data-reveal
                >
                    <div className="grid grid-cols-2 gap-2 rounded-xl bg-cream p-1">
                        {bookingTypes.map((bookingType) => (
                            <button
                                key={bookingType}
                                type="button"
                                onClick={() => onTypeChange(bookingType)}
                                aria-pressed={type === bookingType}
                                className={`rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                                    type === bookingType
                                        ? 'bg-gold text-navy'
                                        : 'text-navy/70 hover:text-navy'
                                }`}
                            >
                                {t(`booking.tabs.${bookingType}`)}
                            </button>
                        ))}
                    </div>

                    <div className="mt-6">
                        {type === 'taxi' ? (
                            <TaxiForm idPrefix="reservation-taxi" />
                        ) : (
                            <TourForm idPrefix="reservation-tour" />
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Reservations
