import { IEvent } from "../interface/common-interface";
import { EventModel } from "../models/event-model";


export class CreateService {
    create = async (body: IEvent): Promise<IEvent | null> => {
         return await EventModel.create(body)
    }
}