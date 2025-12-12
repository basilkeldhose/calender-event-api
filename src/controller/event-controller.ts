import moment from "moment-timezone";
import { error_message } from "../constants/error-contants";
import { ExpressRequest, ExpressResponse, IEvent } from "../interface/common-interface";
import { ControllerHandler } from "../utilities/handlers/controller-handlers";
import { bodyRequiredValidator } from "../utilities/handlers/validation-handler";
import { ListServices } from "../services/list-services";
import { CreateService } from "../services/create-service";

export class EventController extends ControllerHandler {

    private list_service = new ListServices()
    private create_service = new CreateService()

    // Create a new event
    createEvent = async (request: ExpressRequest, response: ExpressResponse) => {
        try {
            const body: IEvent = request.body;
            const required = ['title', 'description', 'startTime', 'endTime'];
            const validationError = bodyRequiredValidator(body, required);
            if (validationError) {
                return this.error(response, 400, error_message.body_validation_error, validationError);
            }   
            // Validate date formats
            const pStart = moment(body?.startTime);
            const pEnd = moment(body?.endTime); 

            if (!pStart.isValid() || !pEnd.isValid()) {
                return this.error(response, 400, error_message.invalid_date);
            }
            if (!pEnd.isAfter(pStart)) {
                return this.error(response, 400, error_message.end_time_before_start_time);
            }
            const query: Partial<IEvent> = {
                startTime: pStart,
                endTime: pEnd,
            }
            const event_list = await this.list_service.listEvents(query) as IEvent[]
            if (event_list && event_list.length > 0) {
                return this.jsonResponse(response, { conflict: true, message: "Conflict event(s) found", conflicts: event_list });
            }
            console.log("event list",event_list);
            const newEvent:IEvent = {
                title: body.title,
                description: body.description,
                startTime: pStart,
                endTime: pEnd,
            }
            const createdEvent = await this.create_service.create(newEvent);
            return this.jsonResponse(response, { message: "Event created successfully", event: createdEvent });
        }
        catch (error) {
            this.error(response, 500, null, error);
        }
    }

    // Check for conflicting events
    checkConflictEvent = async (request: ExpressRequest, response: ExpressResponse) => {
        try {
            const body: Pick<IEvent, 'startTime' | 'endTime'> = request.body;
            const required = ['startTime', 'endTime'];
            const validationError = bodyRequiredValidator(body, required);
            if (validationError) {
                return this.error(response, 400, error_message.body_validation_error, validationError);
            }
            const pStart = moment(body?.startTime);
            const pEnd = moment(body?.endTime);
            if (!pStart.isValid() || !pEnd.isValid()) {
                return this.error(response, 400, error_message.invalid_date);
            }
            if (!pEnd.isAfter(pStart)) {
                return this.error(response, 400, error_message.end_time_before_start_time);
            }
            const query: Partial<IEvent> = {
                startTime: pStart,
                endTime: pEnd,
            }
            const event_list = await this.list_service.listEvents(query) as IEvent[]
            if (event_list && event_list.length > 0) {
                return this.jsonResponse(response, { conflict: true, message: "Conflict event(s) found", conflicts: event_list });
            }

            // No conflicts
            return this.jsonResponse(response, { conflict: false, message: "No conflict" });

        }
        catch (error) {
            this.error(response, 500, null, error);
        }
    }

    // Suggest alternative times for scheduling an event
    suggestTimes = async (request: ExpressRequest, response: ExpressResponse) => {
        try {
            const body: any = request.body || {};
            const { startTime, endTime, granularityMinutes = 15, bufferMinutes = 15 } = body;

            // basic validation
            const pStart = moment(body?.startTime);
            const pEnd = moment(body?.endTime);
            if (!pStart.isValid() || !pEnd.isValid()) {
                return this.error(response, 400, error_message.invalid_date);
            }
            if (!pEnd.isAfter(pStart)) {
                return this.error(response, 400, error_message.end_time_before_start_time);
            }
            const query: Partial<IEvent> = {
                startTime: pStart,
                endTime: pEnd,
            }

            const conflicts = (await this.list_service.listEvents(query)) as IEvent[];

            if (!conflicts || conflicts.length === 0) {
                return this.jsonResponse(response, { conflict: false, message: 'No conflict' });
            }

            // compute duration and latest conflict end
            const durationMs = pEnd.diff(pStart);
            const latestEnd = moment.max(conflicts.map(c => moment(c.endTime)));

            // round up to granularity and add buffer
            const gran = Number(granularityMinutes) || 15;
            const buffer = Number(bufferMinutes) || 15;
            const roundUp = (m: moment.Moment) => {
                const rem = m.minute() % gran;
                const base = m.clone().seconds(0).milliseconds(0);
                return rem === 0 && base.second() === 0 && base.millisecond() === 0 ? base : base.add(gran - rem, 'minutes');
            };

            const suggestedStart = roundUp(latestEnd).add(buffer, 'minutes');
            const suggestedEnd = suggestedStart.clone().add(durationMs, 'milliseconds');

            return this.jsonResponse(response, {
                conflict: true,
                suggestedTimes: { startTime: suggestedStart.toISOString(true), endTime: suggestedEnd.toISOString(true) }
            });
        } catch (err) {
            return this.error(response, 500, null, err);
        }
    };


}