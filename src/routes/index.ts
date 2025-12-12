
import { Application } from "express"
import event_routes from './event/event-route'

const AppEndPoints = (app:Application)=>{ 

    app.get("/",({res}:any,req)=>res.send('welcome to Calender Event Api v1.0.0'))
    app.use('/api/event',event_routes)
}

export { AppEndPoints }