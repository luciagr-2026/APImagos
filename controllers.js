//const {Magos} = require("./index")

const { Mago } = require("./models")

const getMagos = async (req, res, next) => {

    try {
        const data = await Mago.find()

        res.status(200).json({
            message: `Haciendo GET en /magos`,
            data
        })
    } catch (error) {
        next(error)
    }
}

const getMagosbyId = async (req, res, next) => {

    try {
        const { _id } = req.params

        const data = await Mago.findById(_id)

        res.status(200).json({
            message: `Mostrando el mago con _id ${_id}`,
            data
        })
    } catch (error) {
        next(error)
    }


}

const getMagosbyEdad = async (req, res, next) => {
    try {

        const { edad } = req.params

        const data = await Mago.find({ edad: edad })

        res.status(200).json({
            message: `Mostrando los magos con edad ${edad}`,
            data
        })
    } catch (error) {
        next(error)
    }
}

const getMagosbyNombre = async (req, res, next) => {
    try {
        const { nombre } = req.params

        const data = await Mago.find({ nombre: nombre })

        res.status(200).json({
            message: `Mostrando al mago con nombre ${nombre}`,
            data
        })
    }
    catch (error) {
        next(error)
    }
}

const getMagosbyVivo = async (req, res, next) => {
    try {
        const { vivo } = req.params

        const data = await Mago.find({ vivo: vivo === "true" })

        res.status(200).json({
            message: `Mostrando los magos cuyo vivo sea ${vivo}`,
            data
        })
    } catch (error) {
        next(error)
    }
}

const getMagosbyCasa = async (req, res, next) => {
    try {
        const { casa } = req.params

        const data = await Mago.find({ casa: casa })

        res.status(200).json({
            message: `Mostrando los magos de la casa ${casa}`,
            data
        })
    } catch (error) {
        next(error)
    }
}

const postMagos = async (req, res, next) => {
    try {

        const { body } = req

        const nuevo = new Mago(body)

        await nuevo.save()

        res.status(200).json({
            message: `Mago creado`,
            data: nuevo
        })
    }

    catch (error) {
        next(error)
    }
}

const putMagos =  async (req, res, next) => {

    try{

        const {_id} = req.params
        //const {nombre, edad, casa, vivo} = req.body

        const data = await Mago.findByIdAndUpdate(
            _id,
            req.body,
            { new: true }
        )
   

    res.status(200).json({
        message: `Mago actualizado`,
        data
    })
 } catch(error){
    next(error)
 }
}

const patchMagos = async (req, res, next) => {

    try {

        const { _id } = req.params

        const data = await Mago.findByIdAndUpdate(
            _id,
            req.body,
            { new: true }
        )
        res.status(200).json({
            message: `Mago actualizado`,
            data
        })
    }catch(error){
        next(error)
    }

    
}

const deleteMagos =  async (req, res, next) =>{
   try{
     
    const {_id} = req.params

    const data = await Mago.findByIdAndDelete(_id)

    res.status(200).json({
        message: `Eliminado el mago con el _id ${_id} `,
        data
    })}
    catch(error){
        next(error)
    }
}




module.exports = {
    getMagos,
    getMagosbyId,
    getMagosbyNombre,
    getMagosbyEdad,
    getMagosbyVivo,
    getMagosbyCasa,
    postMagos,
    putMagos,
    patchMagos,
    deleteMagos,
}