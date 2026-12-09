import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FaTelegramPlane, FaWhatsapp } from 'react-icons/fa'
import FormField, { CheckboxField, inputClass } from './FormField'
import {
    taxiInitial,
    taxiServices,
    isRoundTrip,
    validateTaxi,
    buildTaxiMessage,
    todayISO,
    translateError,
} from '../utils/booking'
import { telegramLink, whatsappLink } from '../config/site'

function TaxiForm({ idPrefix = 'taxi' }) {
    const { t } = useTranslation()
    const [values, setValues] = useState(taxiInitial)
    const [errors, setErrors] = useState({})

    // One handler for every field. Tick boxes use "checked", other inputs use "value"
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault() // stop the page from reloading
        const found = validateTaxi(values)
        setErrors(found)
        if (Object.keys(found).length > 0) return // stop if there are errors

        const message = buildTaxiMessage(values)
        const channel = e.nativeEvent.submitter?.value || 'whatsapp'
        const link = channel === 'telegram' ? telegramLink(message) : whatsappLink(message)
        window.open(link, '_blank', 'noopener,noreferrer')
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="reveal-stagger space-y-4">
            <FormField label={t('booking.taxi.service')} htmlFor={`${idPrefix}-service`}>
                <select
                    id={`${idPrefix}-service`}
                    name="service"
                    value={values.service}
                    onChange={handleChange}
                    className={inputClass}
                >
                    {taxiServices.map((s) => (
                        <option key={s.id} value={s.id}>
                            {t(`booking.taxi.services.${s.id}`)}
                        </option>
                    ))}
                </select>
            </FormField>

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

            <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                    label={t('booking.taxi.pickup')}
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
                        placeholder={t('booking.taxi.pickupPlaceholder')}
                    />
                </FormField>
                <FormField
                    label={t('booking.taxi.dropoff')}
                    htmlFor={`${idPrefix}-dropoff`}
                    error={translateError(t, errors.dropoff)}
                >
                    <input
                        id={`${idPrefix}-dropoff`}
                        name="dropoff"
                        type="text"
                        maxLength={120}
                        value={values.dropoff}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder={t('booking.taxi.dropoffPlaceholder')}
                    />
                </FormField>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                    label={t('booking.common.date')}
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
                    label={t('booking.common.time')}
                    htmlFor={`${idPrefix}-time`}
                    error={translateError(t, errors.time)}
                >
                    <input
                        id={`${idPrefix}-time`}
                        name="time"
                        type="time"
                        value={values.time}
                        onChange={handleChange}
                        className={inputClass}
                    />
                </FormField>
            </div>

            {/* Only shown for round-trip services */}
            {isRoundTrip(values.service) && (
                <div className="grid gap-4 sm:grid-cols-2">
                    <FormField
                        label={t('booking.taxi.returnDate')}
                        htmlFor={`${idPrefix}-returnDate`}
                        error={translateError(t, errors.returnDate)}
                    >
                        <input
                            id={`${idPrefix}-returnDate`}
                            name="returnDate"
                            type="date"
                            min={values.date || todayISO()}
                            value={values.returnDate}
                            onChange={handleChange}
                            className={inputClass}
                        />
                    </FormField>
                    <FormField
                        label={t('booking.taxi.returnTime')}
                        htmlFor={`${idPrefix}-returnTime`}
                        error={translateError(t, errors.returnTime)}
                    >
                        <input
                            id={`${idPrefix}-returnTime`}
                            name="returnTime"
                            type="time"
                            value={values.returnTime}
                            onChange={handleChange}
                            className={inputClass}
                        />
                    </FormField>
                </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                    label={t('booking.common.passengers')}
                    htmlFor={`${idPrefix}-passengers`}
                    error={translateError(t, errors.passengers)}
                >
                    <input
                        id={`${idPrefix}-passengers`}
                        name="passengers"
                        type="number"
                        min={1}
                        max={20}
                        value={values.passengers}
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
                    placeholder={t('booking.taxi.notesPlaceholder')}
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
                    {t('booking.taxi.submitWhatsapp')}
                </button>
                <button
                    type="submit"
                    name="channel"
                    value="telegram"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-sky-500"
                >
                    <FaTelegramPlane className="text-lg" />
                    {t('booking.taxi.submitTelegram')}
                </button>
            </div>
        </form>
    )
}

export default TaxiForm