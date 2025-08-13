const express =require("express")
const verfyJWT=require("../middelware/verifyJWT")
const router = express.Router()
const productController=require("../controller/productController")
router.post("/",verfyJWT,productController.addProduct)
router.get("/",productController.findProduct)
router.get("/:id",productController.searchProduct)

router.put("/",verfyJWT,productController.updateProduct)
router.delete("/",verfyJWT,productController.deleteProduct)

module.exports=router