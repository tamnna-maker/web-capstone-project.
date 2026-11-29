import {Router} from "express";
import {createRequest,myRequests,updateRequest} from "../controllers/requestController.js";
import {protect} from "../middleware/authMiddleware.js";
const router=Router();
router.use(protect);
router.get("/mine",myRequests);
router.post("/:bookId",createRequest);
router.patch("/:id",updateRequest);
export default router;