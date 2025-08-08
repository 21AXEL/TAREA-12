import Cliente from '../models/Cliente.js'

export const obtenerClientes = async (req, res) => res.json(await Cliente.find())
export const obtenerClientesxId = async (req, res) => res.json(await Cliente.findById(req.params.id))
export const crearCliente = async (req, res) => res.json(await Cliente.create(req.body))
export const actualizarCliente = async (req, res) =>
  res.json(await Cliente.findByIdAndUpdate(req.body._id, req.body, { new: true }))
export const eliminarCliente = async (req, res) =>
  res.json(await Cliente.findByIdAndDelete(req.body._id))

export const agregaTrabajos = async (req, res) => {
  const { idCliente, trabajo } = req.body
  const cliente = await Cliente.findById(idCliente)
  cliente.trabajos.push(trabajo)
  await cliente.save()
  res.json(cliente)
}