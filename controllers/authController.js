import Usuario from '../models/Usuario.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export const registrar = async (req, res) => {
  const { nombre, correo, password } = req.body
  const existe = await Usuario.findOne({ correo })
  if (existe) return res.status(400).json({ mensaje: 'Correo ya registrado' })

  const hash = await bcrypt.hash(password, 10)
  const usuario = new Usuario({ nombre, correo, password: hash })
  await usuario.save()
  res.json({ mensaje: 'Usuario registrado correctamente' })
}

export const login = async (req, res) => {
  const { correo, password } = req.body
  const usuario = await Usuario.findOne({ correo })
  if (!usuario) return res.status(400).json({ mensaje: 'Correo no registrado' })

  const valido = await bcrypt.compare(password, usuario.password)
  if (!valido) return res.status(400).json({ mensaje: 'Contraseña incorrecta' })

  const token = jwt.sign(
    { id: usuario._id, nombre: usuario.nombre },
    process.env.JWT_SECRET,
    { expiresIn: '2h' }
  )

  res.json({ token })
}