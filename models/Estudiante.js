import mongoose from 'mongoose'

const cursoSchema = new mongoose.Schema({
  periodoAcad: String,
  codmateria: String,
  materia: String,
  docente: String,
  calificacionFinal: Number,
  fecha_registro: Date
})

const estudianteSchema = new mongoose.Schema({
  matricula: String,
  apellidos: String,
  nombres: String,
  carrera: String,
  fecha_creacion: { type: Date, default: Date.now },
  cursos: [cursoSchema]
})

export default mongoose.model('Estudiante', estudianteSchema)