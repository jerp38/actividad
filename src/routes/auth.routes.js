const router = require("express").Router();
const auth = require("../controllers/auth.controller");
const verifyToken = require("../middlewares/verifyToken");
const verifyRole = require("../middlewares/verifyRole");

router.post("/register", auth.register);
router.post("/login", auth.login);

router.get("/admin",
  verifyToken,
  verifyRole("admin"),
  (req,res)=> res.send("Zona ADMIN")
);

router.get("/estudiante",
  verifyToken,
  verifyRole("estudiante"),
  (req,res)=> res.send("Zona ESTUDIANTE")
);

router.get("/perfil",
  verifyToken,
  (req,res)=> res.json(req.usuario)
);

module.exports = router;