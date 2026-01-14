import { Router } from "express";
import { requireAuth } from "../middlewares/auth.middleware.js";
import{
    createBid,
    getBidsForGig,
    hireBid,
   
}
from "../controllers/bid.controller.js";

const router = Router();

router.post("/",requireAuth,createBid);

router.get("/:gigId",requireAuth,getBidsForGig);
router.post("/hire/:bidId", requireAuth, hireBid);

export default router;