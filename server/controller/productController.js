const Product = require("../models/modelsProduct")
const addProduct = async (req, res) => {
    const { name, describe, cost, long, audience, img, serving } = req.body
    if (!name || !cost || !serving) return res.status(400).json("name and cost is required")
    const product = await Product.create({
        name, describe, cost, long, audience, img, serving
    })
    if (!product) return res.status(404).json("error while adding the product")
    res.json(product)
}

const findProduct = async (req, res) => {
    const f = await Product.find().lean()
    res.json(f)
}
const searchProduct = async (req, res) => {
    const { id } = req.params
    const f = await Product.findById(id).lean()
    if (!f) return res.status(404).json("not product define:(")
    res.json(f)
}
const updateProduct = async (req, res) => {
    const { id, name, describe, cost, long, audience, img, headers, serving } = req.body
    const updProduct = await Product.findById(id).exec()
    updProduct.name = name
    updProduct.describe = describe,
    updProduct.cost = cost
    updProduct.long = long,
    updProduct.audience = audience
    updProduct.img = img
    updProduct.serving = serving


    const savadUpd = await updProduct.save()
    res.json("the product updated")
}
const deleteProduct = async (req, res) => {
    const { id } = req.body
    if (!id) return res.status(400).json("dont define the item")
    const delProduct = await Product.findById(id).exec()
    const deleteds = await delProduct.deleteOne()
    res.json("the product deleted")
}

module.exports = { addProduct, findProduct, updateProduct, deleteProduct, searchProduct }
