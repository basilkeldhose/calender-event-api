import e, { Router } from "express";
import { EventController } from "../../controller/event-controller";


const router = Router();
const event = new EventController

router.post("/create",(req,res)=>event.createEvent(req,res));
router.post("/check-conflicts",(req,res)=>event.checkConflictEvent(req,res));
router.post("/suggest-times",(req,res)=>event.suggestTimes(req,res));

export default router