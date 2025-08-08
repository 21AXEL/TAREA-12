import mongoose from 'mongoose'

const usuarioSchema = new mongoose.Schema({
  nombre: String,
  correo: { type: String, unique: true },
  password: String,
  fecha_creacion: { type: Date, default: Date.now }
})

export default mongoose.model('Usuario', usuarioSchema)