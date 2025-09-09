import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import HotelModuleService from "../../../../modules/hotel/service"
import { HOTEL_MODULE } from "../../../../modules/hotel"

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
    const hotelService = req.scope.resolve<HotelModuleService>(HOTEL_MODULE)
    const booking = await hotelService.retrieveBooking(req.params.id, { relations: ["hotel"] })
    res.json({ booking })
}
