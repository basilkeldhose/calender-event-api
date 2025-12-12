import { IErrorCode } from "../interface/common-interface"


export const status_code: { [key: number]: string } = {
    400: "Bad request",
    401: "Unauthorized",
    403: "Forbidden",
    404: "Not found",
    405: "Method not allowed",
    409: "Conflict request",
    500: "Internal server error"
}

const error_code = {
    user:'100',
    event:'101',
    body:'102'
}

export const error_message :{ [key: string]: IErrorCode }= {
 "body_validation_error": {
        message: "please fill in all required fields",
        code: `${error_code.body}_400`
    },
"invalid_date":{
    message:"Invalid date format for startTime or endTime",
    code:`${error_code.event}_400`
},
"end_time_before_start_time":{
    message:"ndTime must be after startTime",
    code:`${error_code.event}_400`
}
}