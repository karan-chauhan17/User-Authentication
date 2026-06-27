const mongodb= require('mongodb')
const mongoose= require('mongoose')

const MONGOD_LOCAL_URL= 'mongodb://0.0.0.0:27017/jewelry_db'

mongoose.connect(MONGOD_LOCAL_URL)
const db= mongoose.connection


db.on('connected',()=>{
    console.log('connected to mongodb ')
})
db.on('disconnected',()=>{
    console.log('mongodb disconnected')
})

db.on('error',(err)=>{
    console.log(err)
})

module.exports= db

