import { Router } from "express";
import { requireAuth } from "../middlewares/auth.middleware.js";
import {
  getGigs,
  createGig,
  closeGig,
  getGigsDetail,
  myGigs

  
} from "../controllers/gig.controller.js";

const router = Router();

// public
router.get("/", getGigs);
router.get("/details/:id",requireAuth, getGigsDetail);
router.get("/myGigs", requireAuth, myGigs);

// protected


router.post("/", requireAuth, createGig);

router.patch("/:id/close", requireAuth, closeGig);

export default router;
