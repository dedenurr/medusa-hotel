import { Module } from "@medusajs/framework/utils"
import HotelModuleService from "./service"

export const HOTEL_MODULE = "hotel"

export default Module(HOTEL_MODULE, {
    service: HotelModuleService,
})
