import { MedusaService } from "@medusajs/framework/utils"
import Hotel from "./models/hotel"
import Booking from "./models/booking"

// Service Factory akan auto-generate CRUD: createHotels, listHotels, createBookings, dll.
export default class HotelModuleService extends MedusaService({ Hotel, Booking }) {

}
