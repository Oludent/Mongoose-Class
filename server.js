require('dotenv').config()

const express = require('express')

require('./database/database')
const userRouter = require('./routes/userRouter')
const postRouter = require('./routes/postRouter')
const PORT = process.env.PORT || 2002


const app = express()


app.use(express.json())

app.use(userRouter)
app.use(postRouter)





app.listen(PORT, ()=>{
    console.log(`Server is runing on PORT: ${PORT}`)
})