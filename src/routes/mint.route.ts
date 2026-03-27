import { Router } from "express";
import { mintController } from "../controllers/mint.controller.js";

const router: Router = Router();

router.route("/").post(mintController);

export default router;
