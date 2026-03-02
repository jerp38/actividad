module.exports = (rolPermitido) => {
  return (req, res, next) => {
    if (req.usuario.rol !== rolPermitido) {
      return res.status(403).send("Rol insuficiente");
    }
    next();
  };
};