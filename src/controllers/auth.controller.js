const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  const { usuario, password, rol } = req.body;

  const hash = await bcrypt.hash(password, 10);

  const user = new User({
    usuario,
    password: hash,
    rol
  });

  await user.save();
  res.send("Usuario creado");
};

exports.login = async (req, res) => {
  const { usuario, password } = req.body;

  const user = await User.findOne({ usuario });
  if (!user) return res.status(401).send("Usuario no encontrado");

  const valido = await bcrypt.compare(password, user.password);
  if (!valido) return res.status(401).send("Contraseña incorrecta");

  const token = jwt.sign(
    { id: user._id, rol: user.rol, usuario: user.usuario },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({ token });
};