const User = require("../models/modelsUser")

const addUser = async (req, res) => {
    const { userName, password, name, mail, phone } = req.body
    const user = await User.create({
        userName,
        password,
        name,
        mail,
        phone,
    })
    res.json(user)
}

const deleteUser = async (req, res) => {
    const { id } = req.body
    const delUser = await User.findById(id)
    const deleted = await delUser.deleteOne()
    res.json("the User deleted")
}

const findUser = async (req, res) => {
    const f = await User.find().lean()
    res.json(f)
}
module.exports = { addUser, deleteUser, findUser }
