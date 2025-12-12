import mongoose from "mongoose";
import { IEvent } from "../interface/common-interface";


const schema = new mongoose.Schema({
    title: {type: String, required: true},
    description: {type: String, required: true},
    startTime: {type: Date, required: true},
    endTime: {type: Date, required: true},
    updatedAt: {type: String, default: Date.now},
    createdAt: {type: Date, default: Date.now}
})


export const EventModel = mongoose.model<IEvent & mongoose.Document>('event',schema)