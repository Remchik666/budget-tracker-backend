import { Document, Types } from 'mongoose';
import { Schema, model } from 'mongoose';
import { timeStamp } from 'node:console';

export interface IWallet extends Document {
    name: string,
    balance: number,
    currency: string,
    userId: Types.ObjectId,
    isDefault: boolean
}

const walletSchema = new Schema<IWallet>({
    name: {
        required: true,
        type: String,
    },
    balance: {
        required: true,
        default: 0,
        type: Number,
    },
    currency: {
        required: true,
        type: String,
    },
    userId: {
        required: true,
        type: Schema.Types.ObjectId,
        ref: 'User',
    },
    isDefault: {
        type: Boolean,
        default: false,
    }
}, {
    timestamps: true,
})

export const Wallet = model<IWallet>('Wallet', walletSchema);