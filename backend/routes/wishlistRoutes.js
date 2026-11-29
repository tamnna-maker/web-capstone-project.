import {Router} from "express";
import {addWish,getWishes,deleteWish} from "../controllers/wishlistController.js";
import {protect} from "../middleware/authMiddleware.js";
const router=Router(); router.use(protect);
router.get("/",getWishes); router.post("/",addWish); router.delete("/:id",deleteWish);
export default router;