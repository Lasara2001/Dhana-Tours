import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FaTelegramPlane, FaWhatsapp } from 'react-icons/fa'
import FormField, { CheckboxField, inputClass } from './FormField'
import {
    tourInitial,
    validateTour,
    buildTourMessage,
    todayISO,
    translateError,
} from '../utils/booking'
import { telegramLink, whatsappLink } from '../config/site'
import { packages } from '../data/packages'

function TourForm({ idPrefix = 'tour' }) {
    const { t } = useTranslation()
    const [values, setValues] = useState(tourInitial)
    const [errors, setErrors] = useState({})

    // Tick boxes use "checked", other inputs use "value"
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const found = validateTour(values)
        setErrors(found)
        if (Object.keys(found).length > 0) return

        const message = buildTourMessage(values)
        const channel = e.nativeEvent.submitter?.value || 'whatsapp'
        const link = channel === 'telegram' ? telegramLink(message) : whatsappLink(message)
        window.open(link, '_blank', 'noopener,noreferrer')
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="reveal-stagger space-y-4">
            <FormField
                label={t('booking.common.name')}
                htmlFor={`${idPrefix}-name`}
                error={translateError(t, errors.name)}
            >
                <input
                    id={`${idPrefix}-name`}
                    name="name"
                    type="text"
                    maxLength={60}
                    value={values.name}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder={t('booking.common.namePlaceholder')}
                />
            </FormField>

            <FormField
                label={t('booking.tour.tour')}
                htmlFor={`${idPrefix}-tour`}
                error={translateError(t, errors.tour)}
            >
                <select
                    id={`${idPrefix}-tour`}
                    name="tour"
                    value={values.tour}
                    onChange={handleChange}
                    className={inputClass}
                >
                    <option value="">{t('booking.tour.chooseTour')}</option>
                    {packages.map((pkg) => (
                        <option key={pkg.id} value={`${pkg.title} (${pkg.duration})`}>
                            {t(`packages.items.${pkg.id}.title`)} ({pkg.duration})
                        </option>
                    ))}
                    <option value="Customized tour">{t('booking.tour.customTour')}</option>
                </select>
            </FormField>

            <div className="grid gap-4 sm:grid-cols-3">
                <FormField
                    label={t('booking.tour.startDate')}
                    htmlFor={`${idPrefix}-date`}
                    error={translateError(t, errors.date)}
                >
                    <input
                        id={`${idPrefix}-date`}
                        name="date"
                        type="date"
                        min={todayISO()}
                        value={values.date}
                        onChange={handleChange}
                        className={inputClass}
                    />
                </FormField>
                <FormField
                    label={t('booking.tour.travelers')}
                    htmlFor={`${idPrefix}-travelers`}
                    error={translateError(t, errors.travelers)}
                >
                    <input
                        id={`${idPrefix}-travelers`}
                        name="travelers"
                        type="number"
                        min={1}
                        max={30}
                        value={values.travelers}
                        onChange={handleChange}
                        className={inputClass}
                    />
                </FormField>
                <FormField
                    label={t('booking.common.luggage')}
                    htmlFor={`${idPrefix}-luggage`}
                    error={translateError(t, errors.luggage)}
                >
                    <input
                        id={`${idPrefix}-luggage`}
                        name="luggage"
                        type="number"
                        min={0}
                        max={30}
                        value={values.luggage}
                        onChange={handleChange}
                        className={inputClass}
                    />
                </FormField>
            </div>

            <FormField
                label={t('booking.tour.pickup')}
                htmlFor={`${idPrefix}-pickup`}
                error={translateError(t, errors.pickup)}
            >
                <input
                    id={`${idPrefix}-pickup`}
                    name="pickup"
                    type="text"
                    maxLength={120}
                    value={values.pickup}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder={t('booking.tour.pickupPlaceholder')}
                />
            </FormField>

            <CheckboxField
                id={`${idPrefix}-childSeat`}
                name="childSeat"
                label={t('booking.common.childSeat')}
                checked={values.childSeat}
                onChange={handleChange}
            />

            <FormField label={t('booking.common.notesOptional')} htmlFor={`${idPrefix}-notes`}>
                <textarea
                    id={`${idPrefix}-notes`}
                    name="notes"
                    rows={3}
                    maxLength={300}
                    value={values.notes}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder={t('booking.tour.notesPlaceholder')}
                />
            </FormField>

            <div className="grid gap-3 sm:grid-cols-2">
                <button
                    type="submit"
                    name="channel"
                    value="whatsapp"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-3 font-semibold text-white transition-colors hover:bg-green-600"
                >
                    <FaWhatsapp className="text-lg" />
                    {t('booking.tour.submitWhatsapp')}
                </button>
                <button
                    type="submit"
                    name="channel"
                    value="telegram"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-sky-500"
                >
                    <FaTelegramPlane className="text-lg" />
                    {t('booking.tour.submitTelegram')}
                </button>
            </div>
        </form>
    )
}

export default TourForm