const express = require("express")
const router = express.Router();

const {getUsers, getUserById} = require("../controller/studentController")

const authorizedrole=require("../middleware/rolemiddleware");
const authmiddleware = require("../middleware/authmiddleware");

router.get("/getusers", 
    authmiddleware,
    authorizedrole("admin"),
    getUsers
);

router.get("/getuserbyId",
    authmiddleware,
    getUserById
);

module.exports = router;