const express = require('express')
const cors = require('cors')
require('dotenv').config()
require('./dbConnection')
const router = require('./router')
const myServer = express()
myServer.use(cors())
myServer.use(express.json())
myServer.use(router)
myServer.use('/uploads',express.static('./uploads'))
const PORT = process.env.PORT || 3000
myServer.listen(PORT,()=>{
    console.log("Server Stared to run in",PORT);
    
})