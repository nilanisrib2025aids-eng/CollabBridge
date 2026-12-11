function Home() {
    return (
        <div className="bg-gray-100 h-screen">

            <div className="bg-blue-900 text-white p-5">
                <h2 className="text-2xl font-bold mb-2">
                    CollabBridge
                </h2>

            <nav>
                <a href="/" className="mr-3">Home</a>
                <a href="/exploreproject" className="mr-3">Explore Project</a>
                <a href="/createproject" className="mr-3">Create Project</a>
                <a href="#how" className="mr-3">How It Works</a>
                <a href="#features" className="mr-3">Features</a>
                <a href="/login" className="mr-3">Login</a>
                <a href="/register">Register</a>
                

            </nav>
        </div>

        <div className="text-center p-16">
            <h1 className="text-4xl font-bold text-blue-900 mb-5">
                Have an Idea?Find Your Team!
            </h1>

            <p className="text-lg text-gray-700 mb-6">
                Connect with students from different colleges,
                share project ideas and build projects together.
            </p>

            <a href="/exploreproject">
                <button className="bg-blue-700 text-white px-8 py-3 rounded-lg">
                    Get Started
                </button>
            </a>
        </div>

        <div id="how" className="text-center p-5">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
                How It Works
            </h2>

            <div className="bg-white p-6 mb-7 rounded-lg shadow-2xl">
                <h3 className="text-xl font-bold text-blue-700">
                    1. Create Your Profile
                </h3>
                <p className="text-gray-600 mt-2">
                    Register and share your skills and interests.
                </p>
            </div>

            <div className="bg-white p-6 mb-7 rounded-lg shadow-2xl">
                <h3 className="text-xl font-bold text-blue-700">
                    2. Explore Projects
                </h3>
                <p className="text-gray-600 mt-2">
                    Discover projects posted by students.
                </p>
            </div>

            <div className="bg-white p-6 mb-7 rounded-lg shadow-2xl">
                <h3 className="text-xl font-bold text-blue-700">
                    3. Connect & Collaborate
                </h3>
                <p className="text-gray-600 mt-2">
                    Connect with students and build your team.
                </p>
            </div>
        </div>

        <div id="features" className="text-center p-8">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
                Our Features
            </h2>

            <div className="flex justify-center gap-5 flex-wrap">

                <div className="bg-white p-6 rounded-lg shadow-2xl">
                    <h3 className="text-lg font-bold text-blue-700">
                        Find Teammates
                    </h3>
                    <p className="text-gray-600 mt-2">
                        Find students with similar interests.
                    </p>
            </div>

          <div className="bg-white p-6 rounded-lg shadow-2xl">
            <h3 className="text-lg font-bold text-blue-700">
              Share Ideas
            </h3>
            <p className="text-gray-600 mt-2">
              Share your project ideas with others.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-2xl">
            <h3 className="text-lg font-bold text-blue-700">
              Connect Colleges
            </h3>
            <p className="text-gray-600 mt-2">
              Connect with students across colleges.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-2xl">
            <h3 className="text-lg font-bold text-blue-700">
              Team Collaboration
            </h3>
            <p className="text-gray-600 mt-2">
              Work together and build projects.
            </p>
          </div>

        </div>
      </div>

      <div className="text-center p-8">
        <h2 className="text-3xl font-bold text-blue-900 mb-4">
          Why CollabBridge??
        </h2>

        <p className="text-gray-700">
          Bringing student ideas and talents together
          to create something amazing.
        </p>
      </div>

      <div className="bg-blue-900 text-white text-center p-5">
        <p className="mt-2">Connect. Collaborate. Create.</p>
      </div>

    </div>
    )
}

export default Home
