console.clear();
console.log(`Iniciando API`)


const express = require('express')
const cors =  require('cors')
const mongoose = require('mongoose');
const { router } = require('./router');
const { middleware404, middleware500 } = require('./middlewares');

require('dotenv').config()

const {PORT, MONGO_URI} = process.env

const conectar = async () => {
    await mongoose.connect(MONGO_URI)
    .then(res => console.log(`Conectado a Mongo`))
    .catch(err => console.log(err))
}

conectar()


const app = express()


app.use(express.urlencoded({extended : false}))
app.use(cors())
app.use(express.json())
app.use('/magos' , router)

app.use(middleware404)
app.use(middleware500)


app.listen(PORT , ()=> console.log(`API Iniciada en localhost:${PORT}`))