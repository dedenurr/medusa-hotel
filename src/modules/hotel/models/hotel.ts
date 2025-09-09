import { model } from "@medusajs/framework/utils"

const Hotel = model.define("hotel", {
    id: model.id().primaryKey(),
    name: model.text(),           // wajib
    location: model.text().nullable(),
    rooms: model.number().default(1), // jumlah kamar
})

export default Hotel
