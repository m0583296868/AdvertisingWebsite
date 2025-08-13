const express =require("express")
const router = express.Router()
const cartController=require("../controller/cartController")
const verfyJWT=require("../middelware/verifyJWT")
router.post("/",verfyJWT,cartController.addCart)
router.get("/",verfyJWT,cartController.findCart)

router.delete("/",verfyJWT,cartController.deleteCart)

module.exports=router