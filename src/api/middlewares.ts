import { defineMiddlewares, validateAndTransformBody } from "@medusajs/framework/http"
import { PostStoreCreateHotel } from "./store/hotels/validators"
import { PostStoreCreateBooking } from "./store/bookings/validators"

export default defineMiddlewares({
    routes: [
        { matcher: "/store/hotels", method: "POST", middlewares: [validateAndTransformBody(PostStoreCreateHotel)] },
        { matcher: "/store/bookings", method: "POST", middlewares: [validateAndTransformBody(PostStoreCreateBooking)] },
    ],
})
