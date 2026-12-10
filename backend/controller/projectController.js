
const Project = require("../models/project");

// CREATE PROJECT
const createProject = async (req, res) => {
    try {

        const { title, description, domain, skills, teamSize } = req.body;

        const project = new Project({
            title,
            description,
            domain,
            skills,
            teamSize,
            createdBy: req.user.id
        });

        await project.save();

        res.status(201).json({
            success: true,
            message: "Project created successfully",
            data: project
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

// GET ALL PROJECTS
const getProjects = async (req, res) => {
    try {

        const projects = await Project.find();

        res.status(200).json({
            success: true,
            message: "Projects fetched successfully",
            data: projects
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

module.exports = { createProject, getProjects };
