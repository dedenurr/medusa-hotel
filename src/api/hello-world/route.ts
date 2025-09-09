import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"

export const GET = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    res.status(201).json({
        message: "[GET] Hello, World!"
    })
}

