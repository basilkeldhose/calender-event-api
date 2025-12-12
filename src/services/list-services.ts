import { IEvent } from "../interface/common-interface";
import { EventModel } from "../models/event-model";
import { objectSanitizer } from "../utilities/handlers/validation-handler";

export class ListServices {
    listEvents = async (query: Partial<IEvent>):Promise<IEvent[]> => {
        let filter = objectSanitizer(query);
      return  await EventModel.find({
            startTime: { $lt: filter.startTime },
            endTime: { $gt: filter.endTime }
        });
    }
}