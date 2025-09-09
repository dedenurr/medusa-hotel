import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import HotelModuleService from "../../../modules/hotel/service"
import { HOTEL_MODULE } from "../../../modules/hotel"

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
    const hotelService = req.scope.resolve<HotelModuleService>(HOTEL_MODULE)
    const hotels = await hotelService.listHotels({}, { order: { created_at: "DESC" } })
    res.json({ hotels })
}

type CreateHotelBody = {
    name: string
    location?: string
    rooms: number
}

export const POST = async (req: MedusaRequest<CreateHotelBody>, res: MedusaResponse) => {
    const hotelService = req.scope.resolve<HotelModuleService>(HOTEL_MODULE)
    const hotel = await hotelService.createHotels({
        name: req.validatedBody.name,
        location: req.validatedBody.location ?? null,
        rooms: req.validatedBody.rooms,
    })
    res.status(201).json({ hotel })
}
