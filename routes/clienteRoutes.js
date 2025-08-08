import express from 'express'
import verificaToken from '../middleware/verificaToken.js'
import {
  obtenerClientes, obtenerClientesxId, crearCliente, actualizarCliente,
  eliminarCliente, agregaTrabajos
} from '../controllers/clienteController.js'

const router = express.Router()
router.use(verificaToken)

router.get('/', obtenerClientes)
router.get('/:id', obtenerClientesxId)
router.post('/', crearCliente)
router.put('/', actualizarCliente)
router.delete('/', eliminarCliente)
router.post('/trabajo', agregaTrabajos)

export default router