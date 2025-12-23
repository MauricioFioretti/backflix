import mongoose from "mongoose"
import mongoosePaginate from 'mongoose-paginate-v2'

const ClasesSchema = new mongoose.Schema({
    nameClass: {
        type: String,
        unique: true,
        required: true
    },
    iframe: {
        type: String,
        required: true
    },
    linkClase: {
        type: String,
        unique: true,
        required: true
    },
    linkPower: {
        type: String,
        required: true
    },
    messagesApuntes: {
        type: [
            {
                user: {
                    type: String,
                    required: true
                },
                message: {
                    type: String,
                    required: true
                }
            }
        ],
        default: []
    },
    descriptionClase: {
        type: [
            {
                message: {
                    type: String,
                    required: true
                }
            }
        ],
        default: []
    },
    chatVivo: {
        type: String
    },
    category: {
        type: String,
        required: true,
        enum: ["desarrollo", "javascript", "react", "backend"]
    },
    numberClass: {
        type: String,
        required: true
    }
})

ClasesSchema.plugin(mongoosePaginate)

export const Clase = mongoose.model('clases', ClasesSchema)