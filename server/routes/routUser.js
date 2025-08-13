const express =require("express")
const router = express.Router()
const userController=require("../controller/userController")
router.get("/",userController.findUser)

router.post("/",userController.addUser)
router.delete("/",userController.deleteUser)

module.exports=router