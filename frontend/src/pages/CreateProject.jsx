
import { useState } from "react";
import API from "../components/api";
import { useNavigate } from "react-router-dom";

function CreateProject() {

    const [project, setProject] = useState({
        title: "",
        description: "",
        domain: "",
        skills: "",
        teamSize: ""
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setProject({
            ...project,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

            const response = await API.post(
                "/api/projects/create",
                {
                    ...project,
                    skills: project.skills.split(",").map(skill => skill.trim()),
                    teamSize: Number(project.teamSize)
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success === true) {

                alert("Project created successfully!");

                setProject({
                    title: "",
                    description: "",
                    domain: "",
                    skills: "",
                    teamSize: ""
                });

                navigate("/exploreproject");

            }

        } catch (error) {
            console.log(error.message);
            alert("Project creation failed");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">

            <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow-md">

                <h1 className="text-3xl font-bold text-blue-900 text-center mb-2">
                    Create Project
                </h1>

                <p className="text-gray-500 text-center mb-6">
                    Share your idea and find your teammates.
                </p>

                <form onSubmit={handleSubmit}>

                    <label className="block font-semibold mb-2">
                        Project Title
                    </label>

                    <input
                        type="text"
                        name="title"
                        value={project.title}
                        onChange={handleChange}
                        placeholder="Enter project title"
                        className="w-full border p-2 rounded mb-4"
                        required
                    />

                    <label className="block font-semibold mb-2">
                        Project Description
                    </label>

                    <textarea
                        name="description"
                        value={project.description}
                        onChange={handleChange}
                        placeholder="Describe your project"
                        className="w-full border p-2 rounded mb-4"
                        rows="4"
                        required
                    />

                    <label className="block font-semibold mb-2">
                        Domain
                    </label>

                    <select
                        name="domain"
                        value={project.domain}
                        onChange={handleChange}
                        className="w-full border p-2 rounded mb-4"
                        required
                    >
                        <option value="">Select Domain</option>
                        <option value="Web Development">Web Development</option>
                        <option value="Artificial Intelligence">Artificial Intelligence</option>
                        <option value="Machine Learning">Machine Learning</option>
                        <option value="Data Science">Data Science</option>
                        <option value="App Development">App Development</option>
                        <option value="IoT">IoT</option>
                    </select>

                    <label className="block font-semibold mb-2">
                        Required Skills
                    </label>

                    <input
                        type="text"
                        name="skills"
                        value={project.skills}
                        onChange={handleChange}
                        placeholder="React, Node.js, MongoDB"
                        className="w-full border p-2 rounded mb-4"
                        required
                    />

                    <label className="block font-semibold mb-2">
                        Team Size
                    </label>

                    <input
                        type="number"
                        name="teamSize"
                        value={project.teamSize}
                        onChange={handleChange}
                        placeholder="Enter total team size"
                        min="2"
                        className="w-full border p-2 rounded mb-6"
                        required
                    />

                    <button
                        type="submit"
                        className="w-full bg-blue-900 text-white p-3 rounded hover:bg-blue-800"
                    >
                        Post Project
                    </button>

                </form>

            </div>

        </div>
    );
}

export default CreateProject;
