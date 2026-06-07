import { Routes, Route } from "react-router-dom";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import ProjectDetail from "./pages/ProjectDetail";

function App() {
    return (
        <div className="min-h-screen bg-black text-white">
            <Routes>
                <Route
                    path="/"
                    element={
                        <>
                            <Hero />
                            <Projects />
                        </>
                    }
                />
                <Route path="/projects/:id" element={<ProjectDetail />} />
            </Routes>
        </div>
    );
}

export default App;
