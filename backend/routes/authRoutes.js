const express = require("express")
const router = express.Router();

const {studentRegister, studentLogin} = require("../controller/authController")
router.post("/register",studentRegister);
router.post("/login",studentLogin);




module.exports = router;