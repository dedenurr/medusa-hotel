import { model } from "@medusajs/framework/utils"
import Hotel from "./hotel"

const Booking = model.define("booking", {
    id: model.id().primaryKey(),

    // relasi: banyak booking belongsTo satu hotel
    hotel: model.belongsTo(() => Hotel),

    guest_name: model.text(),
    email: model.text().nullable(),

    // simpan sebagai DateTime
    check_in: model.dateTime(),
    check_out: model.dateTime(),
})

export default Booking
