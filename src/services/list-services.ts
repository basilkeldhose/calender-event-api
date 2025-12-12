import { IEvent } from "../interface/common-interface";
import { EventModel } from "../models/event-model";
import { objectSanitizer } from "../utilities/handlers/validation-handler";

export class ListServices {
    listEvents = async (query: Partial<IEvent>):Promise<IEvent[]> => {
        let filter = objectSanitizer({...query});
        console.log("filter",filter);
        let filter_query ={
              startTime: { $lt: new Date(filter.endTime) },
            endTime:{ $gt: new Date(filter.startTime) } 

        }
        console.log("filter query",filter_query);
      return  await EventModel.find(filter_query);
    }
}