import { useTranslation } from 'react-i18next'
import TaxiForm from './TaxiForm'
import TourForm from './TourForm'

const bookingTypes = ['taxi', 'tour']

function Reservations({ type, onTypeChange }) {
    const { t } = useTranslation()

    return (
        <section id="reservations" className="scroll-mt-20 bg-navy py-16 md:py-24">
            <div className="mx-auto max-w-4xl px-4 md:px-8">
                <div className="text-center" data-reveal>
                    <p className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                        <span className="h-px w-8 bg-gold" />
                        {t('reservations.tag')}
                        <span className="h-px w-8 bg-gold" />
                    </p>
                    <h2 className="mt-4 font-heading text-3xl font-bold text-white md:text-5xl">
                        {t('reservations.title')}
                    </h2>
                    <p className="mx-auto mt-5 max-w-2xl text-white/75">
                        {t('reservations.subtitle')}
                    </p>
                </div>

                <div
                    className="mt-10 rounded-2xl border border-white/10 bg-navy-light p-5 shadow-2xl sm:p-8"
                    data-reveal
                >
                    <div className="grid grid-cols-2 gap-2 rounded-xl bg-navy p-1">
                        {bookingTypes.map((bookingType) => (
                            <button
                                key={bookingType}
                                type="button"
                                onClick={() => onTypeChange(bookingType)}
                                aria-pressed={type === bookingType}
                                className={`rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                                    type === bookingType
                                        ? 'bg-gold text-navy'
                                        : 'text-white/80 hover:text-white'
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
