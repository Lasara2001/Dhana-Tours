import {
    FaPlaneArrival,
    FaMapMarkedAlt,
    FaCar,
    FaSun,
    FaLandmark,
    FaRoute,
} from 'react-icons/fa'

// Visitor-facing text is in the locale files, found with the "id".
export const services = [
    {
        id: 'airport',
        icon: FaPlaneArrival,
        image: '/images/services/airport.webp',
        bookingType: 'taxi',
    },
    {
        id: 'round-tours',
        icon: FaMapMarkedAlt,
        image: '/images/services/round-tour.webp',
        bookingType: 'tour',
    },
    {
        id: 'car-rental',
        icon: FaCar,
        image: '/images/services/car-rental.webp',
        bookingType: 'taxi',
    },
    {
        id: 'day-tours',
        icon: FaSun,
        image: '/images/services/day-tour.webp',
        bookingType: 'tour',
    },
    {
        id: 'city-tours',
        icon: FaLandmark,
        image: '/images/services/city-tour.webp',
        bookingType: 'tour',
    },
    {
        id: 'custom-itineraries',
        icon: FaRoute,
        image: '/images/services/custom-itinerary.webp',
        bookingType: 'tour',
    },
]