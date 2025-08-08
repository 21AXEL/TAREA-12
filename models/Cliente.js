import mongoose from 'mongoose'

const trabajoSchema = new mongoose.Schema({
  descripcion: String,
  fecha: Date,
  costo: Number
})

const clienteSchema = new mongoose.Schema({
  nombre: String,
  correo: String,
  telefono: String,
  trabajos: [trabajoSchema]
})

export default mongoose.model('Cliente', clienteSchema)