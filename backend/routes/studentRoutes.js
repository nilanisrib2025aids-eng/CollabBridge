const express = require("express")
const router = express.Router();
const {studentRegister, studentLogin, getUsers} = require("../controller/studentController")
router.post("/register",studentRegister);
router.post("/login",studentLogin);
const authorizedrole=require("../middleware/rolemiddleware");
const authmiddleware = require("../middleware/authmiddleware");

router.get("/getusers", 
    authmiddleware,
    authorizedrole("student"),
    getUsers
);

module.exports = router;