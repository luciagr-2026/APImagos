const mongoose = require('mongoose')

const magosSchema = new mongoose.Schema(
    {
        _id : { 
            type : mongoose.Schema.Types.ObjectId, auto: true
        },
        nombre : String,
        casa : String,
        edad : Number,
        vivo : Boolean,

    },
    {
        collection : 'magos',
        collation : {
            locale : "es",
            strength: 2
        }
    }
)


const Mago = mongoose.model('Mago' , magosSchema)

module.exports = {
    Mago
}