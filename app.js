 const express = require('express')
 const app = express()

 app.use(express.static('public'))

 app.use(express.json())
 const productRouter = require("./routes/productRoutes")

 app.use('/api/products', productRouter)

 app.listen(3000, ()=>{
    console.log("Server is running")
 })