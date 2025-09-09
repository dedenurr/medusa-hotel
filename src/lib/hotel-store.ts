export type Hotel = {
    id: string
    name: string
    location: string
    rooms: number
    created_at: string
}

export type Booking = {
    id: string
    hotel_id: string
    guest_name: string
    email?: string
    check_in: string
    check_out: string
    created_at: string
}

const genId = (prefix: string) => `${prefix}_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`

const hotels: Hotel[] = []
const bookings: Booking[] = []

// seed 2 hotels
hotels.push(
    {
        id: genId("hotel"),
        name: "Seaview Inn",
        location: "Bali",
        rooms: 10,
        created_at: new Date().toISOString(),
    },
    {
        id: genId("hotel"),
        name: "CityLights Hotel",
        location: "Jakarta",
        rooms: 25,
        created_at: new Date().toISOString(),
    }
)

function isDateRangeOverlap(aStart: string, aEnd: string, bStart: string, bEnd: string) {
    const as = new Date(aStart).getTime();
    const ae = new Date(aEnd).getTime();
    const bs = new Date(bStart).getTime();
    const be = new Date(bEnd).getTime();
    return Math.max(as, bs) < Math.min(ae, be);
}

export const store = {
    hotels,
    bookings,
    genId,
    isDateRangeOverlap,
}