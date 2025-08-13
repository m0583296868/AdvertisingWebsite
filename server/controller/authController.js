const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const User = require("../models/modelsUser")
const login = async (req, res) => {
    const { userName, password } = req.body
    // alert(password+" ggggg")

    if (!userName || !password) { return res.status(400).json({ message: "reqireds!" }) }

    const findUser = await User.findOne({ userName: userName }).lean()

    if (!findUser || !findUser.active) { return res.status(401).json({ message: "Unathourized" }) }


    const match = await bcrypt.compare(password, findUser.password)
    if (!match) { return res.status(401).json({ message: "Unathourized" }) }



    ///token
    const userInfo = {
        _id: findUser._id,
        name: findUser.name,
        userName: findUser.userName,
        rolse: findUser.rolse,
        mail: findUser.mail
    }

    const accessToken = jwt.sign(userInfo, process.env.ACCESS_TOKEN_SECRET)
    res.json({ accessToken, name: userInfo.name })



}

const register = async (req, res) => {
    const { userName, password, name, mail, phone } = req.body
    if (!userName || !password || !name || !mail) {
        return res.status(400).json({ message: "reqireds!" })
    }

    const dupUser = await User.findOne({ userName: userName }).lean()
    if (dupUser) {
        return res.status(409).json({ message: "dup user!" })
    }

    const hashPassword = await bcrypt.hash(password, 10)
    const user = User.create({ userName, password: hashPassword, name, mail, phone })
    if (!user) {
        return res.status(400).json({ message: "bad req" })
    }
    res.json({ massege: `${(await user).name} created` })

}
module.exports = { login, register }