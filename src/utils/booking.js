// Today's date as YYYY-MM-DD (local time), used to block past dates
export function todayISO() {
    const now = new Date()
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
    return local.toISOString().split('T')[0]
}

// Limits. Change them to match the size of your vehicle.
const MAX_PASSENGERS = 20
const MAX_TRAVELERS = 30
const MAX_LUGGAGE = 30

// Taxi services.
// "id" is used for the translated name in the locale files (booking.taxi.services.<id>).
// "label" stays in English: it goes into the WhatsApp message sent to the business.
// roundTrip: true means the form also asks for a return date and time.
export const taxiServices = [
    { id: 'airportPickup', label: 'Airport pickup (one way)', roundTrip: false },
    { id: 'airportDropoff', label: 'Airport drop-off (one way)', roundTrip: false },
    { id: 'airportBoth', label: 'Airport pickup & drop-off (both ways)', roundTrip: true },
    { id: 'pointToPoint', label: 'Point to point transfer (one way)', roundTrip: false },
    { id: 'roundTrip', label: 'Round trip (go and return)', roundTrip: true },
]

export function isRoundTrip(serviceId) {
    return taxiServices.some((s) => s.id === serviceId && s.roundTrip)
}

function serviceLabel(serviceId) {
    return taxiServices.find((s) => s.id === serviceId)?.label ?? serviceId
}

export const taxiInitial = {
    service: taxiServices[0].id,
    name: '',
    pickup: '',
    dropoff: '',
    date: '',
    time: '',
    returnDate: '',
    returnTime: '',
    passengers: '1',
    luggage: '1',
    childSeat: false,
    notes: '',
}

export const tourInitial = {
    name: '',
    tour: '',
    date: '',
    travelers: '2',
    luggage: '2',
    childSeat: false,
    pickup: '',
    notes: '',
}

// An error is { key, values }. "key" points to booking.errors.<key> in the locale files.
function makeError(key, values) {
    return { key, values }
}

// Turns an error into text in the visitor's language (t comes from useTranslation)
export function translateError(t, error) {
    return error ? t(`booking.errors.${error.key}`, error.values) : undefined
}

function checkDate(date) {
    if (!date) return makeError('dateRequired')
    if (date < todayISO()) return makeError('datePast')
    return null
}

function checkCount(value, min, max, key) {
    const n = Number(value)
    if (value === '' || !Number.isInteger(n) || n < min || n > max) {
        return makeError(key, { min, max })
    }
    return null
}

// Each validate function returns an object like { name: { key: 'nameRequired' } }.
// An empty object means the form is valid.
export function validateTaxi(v) {
    const errors = {}
    if (!v.name.trim()) errors.name = makeError('nameRequired')
    if (!v.pickup.trim()) errors.pickup = makeError('pickupRequired')
    if (!v.dropoff.trim()) errors.dropoff = makeError('dropoffRequired')

    const dateError = checkDate(v.date)
    if (dateError) errors.date = dateError

    if (!v.time) errors.time = makeError('timeRequired')

    const passengersError = checkCount(v.passengers, 1, MAX_PASSENGERS, 'passengersRange')
    if (passengersError) errors.passengers = passengersError

    const luggageError = checkCount(v.luggage, 0, MAX_LUGGAGE, 'luggageRange')
    if (luggageError) errors.luggage = luggageError

    // Return trip fields are only checked for round-trip services
    if (isRoundTrip(v.service)) {
        if (!v.returnDate) {
            errors.returnDate = makeError('returnDateRequired')
        } else if (v.date && v.returnDate < v.date) {
            errors.returnDate = makeError('returnDateBefore')
        }
        if (!v.returnTime) errors.returnTime = makeError('returnTimeRequired')
    }
    return errors
}

export function validateTour(v) {
    const errors = {}
    if (!v.name.trim()) errors.name = makeError('nameRequired')
    if (!v.tour) errors.tour = makeError('tourRequired')

    const dateError = checkDate(v.date)
    if (dateError) errors.date = dateError

    const travelersError = checkCount(v.travelers, 1, MAX_TRAVELERS, 'travelersRange')
    if (travelersError) errors.travelers = travelersError

    const luggageError = checkCount(v.luggage, 0, MAX_LUGGAGE, 'luggageRange')
    if (luggageError) errors.luggage = luggageError

    if (!v.pickup.trim()) errors.pickup = makeError('tourPickupRequired')
    return errors
}

// Builds the text that will be sent on WhatsApp. It stays in English for the business.
export function buildTaxiMessage(v) {
    return [
        'Hello Dhana Tours, I would like to book a taxi.',
        '',
        `Name: ${v.name.trim()}`,
        `Service: ${serviceLabel(v.service)}`,
        `Pickup: ${v.pickup.trim()}`,
        `Drop-off: ${v.dropoff.trim()}`,
        `Date: ${v.date}`,
        `Time: ${v.time}`,
        ...(isRoundTrip(v.service)
            ? [`Return date: ${v.returnDate}`, `Return time: ${v.returnTime}`]
            : []),
        `Passengers: ${v.passengers}`,
        `Luggage: ${v.luggage}`,
        `Child seat: ${v.childSeat ? 'Yes' : 'No'}`,
        v.notes.trim() ? `Notes: ${v.notes.trim()}` : null,
    ]
        .filter(Boolean)
        .join('\n')
}

export function buildTourMessage(v) {
    return [
        'Hello Dhana Tours, I would like to book a tour.',
        '',
        `Name: ${v.name.trim()}`,
        `Tour: ${v.tour}`,
        `Start date: ${v.date}`,
        `Travelers: ${v.travelers}`,
        `Luggage: ${v.luggage}`,
        `Child seat: ${v.childSeat ? 'Yes' : 'No'}`,
        `Pickup: ${v.pickup.trim()}`,
        v.notes.trim() ? `Notes: ${v.notes.trim()}` : null,
    ]
        .filter(Boolean)
        .join('\n')
}