import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import HotelModuleService from "../../../modules/hotel/service"
import { HOTEL_MODULE } from "../../../modules/hotel"

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
    const hotelService = req.scope.resolve<HotelModuleService>(HOTEL_MODULE)

    const { hotel_id } = req.query as { hotel_id?: string }

    const bookings = await hotelService.listBookings(
        hotel_id ? { hotel_id } : {},
        { order: { created_at: "DESC" }, relations: ["hotel"] } // ambil hotel juga kalau perlu
    )

    res.json({ bookings })
}

type CreateBookingBody = {
    hotel_id: string
    guest_name: string
    email?: string
    check_in: Date
    check_out: Date
}

export const POST = async (req: MedusaRequest<CreateBookingBody>, res: MedusaResponse) => {
    const hotelService = req.scope.resolve<HotelModuleService>(HOTEL_MODULE)

    const { hotel_id, guest_name, email, check_in, check_out } = req.validatedBody

    // 1) validasi tanggal dasar
    if (check_out <= check_in) {
        return res.status(400).json({ message: "check_out harus setelah check_in" })
    }

    // 2) cek bentrok sederhana di JS (aman & jelas)
    const existing = await hotelService.listBookings({ hotel_id })
    const ci = new Date(check_in).getTime()
    const co = new Date(check_out).getTime()

    const clash = existing.find((b) => {
        const bci = new Date(b.check_in as unknown as string).getTime()
        const bco = new Date(b.check_out as unknown as string).getTime()
        return bci < co && bco > ci // overlap rule
    })

    if (clash) {
        return res.status(409).json({
            message: "Tanggal bentrok dengan booking lain",
            conflict_with: { id: clash.id, check_in: clash.check_in, check_out: clash.check_out },
        })
    }

    // 3) create booking
    const booking = await hotelService.createBookings({
        hotel_id,
        guest_name,
        email: email ?? null,
        check_in,
        check_out,
    })

    res.status(201).json({ booking })
}
