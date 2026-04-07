import { z } from "zod";

export const createWalletSchema = z.object({
    name: z.string().min(3).max(30),
    balance: z.number().int().nonnegative().optional(),
    currency: z.string().length(3),
    userId: z.string(),
})

export type CreateWalletInput = z.infer<typeof createWalletSchema>;