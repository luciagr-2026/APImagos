const express = require('express')
const { getMagos, postMagos, putMagos, patchMagos, deleteMagos, getMagosbyId, getMagosbyNombre, getMagosbyVivo, getMagosbyCasa, getMagosbyEdad } = require('./controllers')


const router = express.Router()

router.route('')
.get(getMagos)
.post(postMagos)

router.route('/_id/:_id')
.get(getMagosbyId)
.put(putMagos)
.patch(patchMagos)
.delete(deleteMagos)

router.route('/edad/:edad')
.get(getMagosbyEdad)

router.route('/nombre/:nombre')
.get(getMagosbyNombre)

router.route('/casa/:casa')
.get(getMagosbyCasa)

router.route('/vivo/:vivo')
.get(getMagosbyVivo)

module.exports = {
    router
}