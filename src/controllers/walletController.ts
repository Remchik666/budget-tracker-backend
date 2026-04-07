import { Wallet } from "../models/Wallet.js";
import { Request, Response } from 'express';
import { createWalletSchema } from "../validations/walletSchema.js";
import { z } from "zod";

export async function createWallet(req: Request, res: Response): Promise<void> {
    try {
        const walletData = createWalletSchema.parse(req.body);
        const newWallet = await Wallet.create(walletData);
        res.status(201).json({
            message: newWallet,
            status: 201
        })
    } catch (error) {
        if (error instanceof z.ZodError) {
            res.status(400).json({
                message: "Validation failed",
                details: error.flatten().fieldErrors,
                status: 400
            });
            return;
        }

        if (error instanceof Error) {
            console.log(error.message);
            res.status(500).json({
                message: "Internal Server Error",
                status: 500
            })
        }
    }
}