//בס"ד!!!!! בשם השם נעשה ונצליח!!! תזכורת!! מה המטרה??!!
require("dotenv").config()
const express = require("express")
const cors = require("cors")
const corsOptions = require("./config/corsOptions")
const connectDB=require("./config/dbConn")
const {default: mongoose}=require("mongoose")
const PORT=process.env.PORT||1234
const app=express()
connectDB()

//middlewarse
app.use(cors(corsOptions))
app.use(express.json())
app.use(express.static("public"))
app.use("/api/users",require("./routes/routUser"))
app.use("/api/product",require("./routes/routProduct"))
app.use("/api/cart",require("./routes/routCart"))
app.use("/api/auth",require("./routes/routAuth"))

//routes
app.get("/",(req,res)=>{
    res.send("this is the home page")
})
app.get("/img/:name", (req, res) => {
    const {name} = req.params
    res.sendFile('./public/'+name,{root:__dirname})})

mongoose.connection.once('open' , ()=>{
    console.log('Connected to mongoDB')
    app.listen(PORT,() => console.log(`server running on port ${PORT}`))
})
mongoose.connection.on('error',err=>{
    console.log(err)
})