import type {
    MedusaRequest,
    MedusaResponse
} from "@medusajs/framework/http"
import { store } from "../../../lib/hotel-store"

export const GET = (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    res.json({
        hotels: store.hotels
    })
}

export const POST = (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const { name, location, rooms } = (req.body ?? {}) as {
        name?: string
        location?: string
        rooms?: number

    }
    if (!name || !location || typeof rooms !== "number" || rooms <= 0) {
        return res.status(400).json({
            message: "name, location wajib; rooms harus number > 0",
        })
    }


    const hotel = {
        id: store.genId("hotel"),
        name,
        location,
        rooms,
        created_at: new Date().toISOString(),
    }
    store.hotels.push(hotel)
    return res.status(201).json({ hotel })
}