import { Moment } from "moment-timezone";
import { Request, Response } from "express";

export interface IToken{
    token:string
}
export interface ICreateDoc {
    _id?:string,
    updated_at?:Moment,
    created_at?:Moment,
    created_by?:string | IUser
}
export interface ITokenPayload {
    user_id: string, 
    role?: string, 
    auth_id?: string
    custom_token?:boolean
}
export interface IUser extends ICreateDoc {
    name?:string,
    email?:string,
    phone?:string | null,
}
export interface ExpressResponse extends Response {}

export interface ExpressRequest extends Request {
    payload?: ITokenPayload,
    user?:IUser
}
export interface IErrorCode {
    message:string,
    error?:any,
    code:string
}

export interface IServerError{
    status: number,
    message: string,
    error_message_code:string,
    error?: any
}


export interface IEvent extends ICreateDoc {
    title: string;
    description: string;
    startTime: Moment;
    endTime: Moment;
}