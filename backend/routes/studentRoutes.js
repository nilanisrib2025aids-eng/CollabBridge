const express = require("express")
const router = express.Router();

const {getUsers, getUserById, updateuserprofile, uploadProfilePhoto, getProfilePhoto} = require("../controller/studentController")
const upload = require("../middleware/uploadimagemiddleware");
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

router.patch("/updateprofile",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
);

router.post(
    "/upload-profile-photo",
    authmiddleware,
    upload.single("profilePhoto"),
    uploadProfilePhoto
)

router.get(
    "/get-profile-photo",
    authmiddleware,
    getProfilePhoto
)

module.exports = router;