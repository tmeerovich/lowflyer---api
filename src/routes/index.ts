import { Router } from "express";
import { getExternalTest } from "../controllers/externalTestController";
import { getHealth } from "../controllers/healthController";
import { getPlaces, searchFlights } from "../controllers/searchController";

const router = Router();

router.get("/health", getHealth);
router.get("/places", getPlaces);
router.post("/search", searchFlights);
router.get("/external-test", getExternalTest);

export default router;
