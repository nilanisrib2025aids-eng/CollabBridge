const express = require("express");
const router = express.Router();

const { getProjects, createProject } = require("../controller/projectController");
const authmiddleware = require("../middleware/authmiddleware");
router.get("/all", getProjects);

router.post("/create",
    authmiddleware,
    createProject
);

module.exports = router;
