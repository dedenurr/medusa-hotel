import type {
    MedusaRequest,
    MedusaResponse
} from "@medusajs/framework/http"
import { store } from "../../../../lib/hotel-store"

export const GET = (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const { id } = req.params as { id: string }
    const booking = store.bookings.find(b => b.id === id)
    if (!booking) {
        return res.status(404).json({ message: "Booking tidak ditemukan" })
    }
    return res.json({ booking })
}