import { z } from "zod"

export const PostStoreCreateBooking = z.object({
    hotel_id: z.string().min(1),
    guest_name: z.string().min(1),
    email: z.string().email().optional(),
    check_in: z.coerce.date(),
    check_out: z.coerce.date(),
})
