import type {
    MedusaRequest,
    MedusaResponse
} from "@medusajs/framework/http"
import { store } from "../../../lib/hotel-store"

function valiDate(s?: string) {
    return !!s && !Number.isNaN(Date.parse(s))
}

export const GET = (req: MedusaRequest, res: MedusaResponse) => {
    const { hotel_id, email } = (req.query ?? {}) as {
        hotel_id?: string
        email?: string
    }
    let data = store.bookings
    if (hotel_id) data = data.filter(b => b.hotel_id === hotel_id)
    if (email) data = data.filter(b => (b.email || "").toLowerCase() === email.toLocaleLowerCase())
    res.json({ bookings: data })
}

export const POST = (req: MedusaRequest, res: MedusaResponse) => {
    const { hotel_id, guest_name, email, check_in, check_out } = (req.body ?? {}) as {
        hotel_id?: string
        guest_name?: string
        email?: string
        check_in?: string
        check_out?: string
    }

    if (!hotel_id || !guest_name || !valiDate(check_in) || !valiDate(check_out)) {
        return res.status(400).json({
            message: "hotel_id, guest_name, check_in (YYYY-MM-DD), check_out (YYYY-MM-DD) wajib",
        })
    }

    const hotel = store.hotels.find(h => h.id === hotel_id)
    if (!hotel) {
        return res.status(400).json({ message: "hotel_id tidak ditemukan" })
    }

    // validate overlap check_in & check_out
    const ci = new Date(check_in!).toISOString().slice(0, 10)
    const co = new Date(check_out!).toISOString().slice(0, 10)

    if (new Date(co) <= new Date(ci)) {
        return res.status(400).json({ message: "check_out harus setelah check_in" })
    }

    // validate conflict for the same hotel
    const conflict = store.bookings.some(b =>
        b.hotel_id === hotel_id && store.isDateRangeOverlap(ci, co, b.check_in, b.check_out)
    )
    if (conflict) {
        return res.status(409).json({ message: "tanggal check_in & check_out bentrok dengan booking lain" })
    }

    const booking = {
        id: store.genId("booking"),
        hotel_id,
        guest_name,
        email,
        check_in: ci,
        check_out: co,
        created_at: new Date().toISOString(),
    }
    store.bookings.push(booking)
    return res.status(201).json({ booking })
}
