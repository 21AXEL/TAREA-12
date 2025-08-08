import Estudiante from '../models/Estudiante.js'

export const obtenerEstudiantes = async (req, res) => res.json(await Estudiante.find())
export const crearEstudiante = async (req, res) => res.json(await Estudiante.create(req.body))
export const agregarCurso = async (req, res) => {
  const { idEstudiante, curso } = req.body
  const est = await Estudiante.findById(idEstudiante)
  est.cursos.push(curso)
  await est.save()
  res.json(est)
}