
import { useState, useEffect } from "react";
import API from "../components/api";

function ExploreProjects() {

    const [projects, setProjects] = useState([]);
    const [selectedProject, setSelectedProject] = useState(null);

    useEffect(() => {

        const getProjects = async () => {
            try {

                const response = await API.get("/api/projects/all");

                if (response.data.success === true) {
                    setProjects(response.data.data);
                }

            } catch (error) {
                console.log(error);
            }
        };

        getProjects();

    }, []);

    return (
        <div className="min-h-screen bg-gray-100 p-6">

            <h1 className="text-3xl font-bold text-blue-900 text-center mb-3">
                Explore Projects
            </h1>

            <p className="text-center text-gray-600 mb-8">
                Discover projects and find your teammates.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {projects.length > 0 ? (

                    projects.map((project) => (

                        <div
                            key={project._id}
                            className="bg-white p-5 rounded-lg shadow-md h-[280px] overflow-hidden"
                        >

                            <h2 className="text-xl font-bold text-blue-900 mb-3">
                                {project.title}
                            </h2>

                            <p className="text-gray-600 mb-3 line-clamp-2 break-all">
                                {project.description}
                            </p>

                            <p className="mb-2">
                                <b>Domain:</b> {project.domain}
                            </p>

                            <p className="mb-4">
                                <b>Skills:</b> {project.skills.join(", ")}
                            </p>

                            <button
                                onClick={() => setSelectedProject(project)}
                                className="bg-blue-900 text-white px-4 py-2 rounded"
                            >
                                View Details
                            </button>

                        </div>

                    ))

                ) : (

                    <p className="text-center text-gray-500 col-span-3">
                        No projects available.
                    </p>

                )}

            </div>


            {/* VIEW DETAILS MODAL */}

            {selectedProject && (

                <div className="fixed inset-0 bg-white/10 backdrop-blur-[2px] flex justify-center items-center z-50 p-4">

                    <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-2xl max-h-[85vh] overflow-y-auto">

                        <h2 className="text-2xl font-bold text-blue-900 mb-4">
                            {selectedProject.title}
                        </h2>

                        <p className="text-gray-700 mb-4 break-words">
                            {selectedProject.description}
                        </p>

                        <p className="mb-3">
                            <b>Domain:</b> {selectedProject.domain}
                        </p>

                        <p className="mb-4">
                            <b>Skills:</b> {selectedProject.skills.join(", ")}
                        </p>

                        <button
                            onClick={() => setSelectedProject(null)}
                            className="bg-red-600 text-white px-5 py-2 rounded"
                        >
                            Cancel
                        </button>

                    </div>

                </div>

            )}

        </div>
    );
}

export default ExploreProjects;
