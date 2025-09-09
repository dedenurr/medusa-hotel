import { z } from "zod"

export const PostStoreCreateHotel = z.object({
    name: z.string().min(1),
    location: z.string().optional(),
    rooms: z.coerce.number().int().positive(),
})
