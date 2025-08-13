const Cart = require("../models/modelsCart")

const addCart = async (req, res) => {
    const { product } = req.body
    if (!product) return res.status(400).json("the id is required")
    const cart = await Cart.create({
        product, user: req.user._id
    })
    if (!cart) return res.status(404).json("error while adding the product")
    res.json(cart)
}

const findCart = async (req, res) => {

    const f = await Cart.find({ user: req.user._id }).populate("product")
    res.json(f)
}


const deleteCart = async (req, res) => {
    const { id } = req.body
    if (!id) return res.status(400).json("dont define the item")
    const delCart = await Cart.findById(id).exec()
    const deleteds = await delCart.deleteOne()
    res.json("the cart deleted")
}

module.exports = { addCart, findCart, deleteCart }
