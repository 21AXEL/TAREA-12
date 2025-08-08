import express from 'express'
import verificaToken from '../middleware/verificaToken.js'
import { obtenerEstudiantes, crearEstudiante, agregarCurso } from '../controllers/estudianteController.js'

const router = express.Router()
router.use(verificaToken)

router.get('/', obtenerEstudiantes)
router.post('/', crearEstudiante)
router.post('/curso', agregarCurso)

export default router