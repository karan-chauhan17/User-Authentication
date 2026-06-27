const express= require('express')
const app= express()


require('dotenv').config()
const axios= require('axios')

const cors= require('cors')
app.use(cors())

app.use(express.json())
app.use(express.urlencoded({extended:true}))

//mongodb connection

const db= require('./config/db')

// exports routes
 
const UserRoutes= require('./routes/UserRoute')
app.use('/api',UserRoutes)



app.listen(process.env.PORT,()=>{
    console.log(`server is running on port ${process.env.PORT}`)
})