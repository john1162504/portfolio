import { useParams } from "react-router-dom";
import { projectDetails } from "../data/projects";

const ProjectDetail = () => {
    const { id } = useParams();

    const project = id
        ? projectDetails[id as keyof typeof projectDetails]
        : null;

    if (!project) {
        return (
            <div className="text-center py-20">
                <h1 className="text-2xl">Project not found</h1>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto px-6 py-24">
            <h1 className="text-4xl font-bold mb-6">{project.title}</h1>

            <div className="space-y-16">
                {/* Overview */}
                <section>
                    <h2 className="text-xl font-semibold text-white mb-2">
                        Overview
                    </h2>
                    <p className="text-gray-400">{project.overview}</p>
                </section>
                {/* Architecture */}
                {project.architectureLayers &&
                    project.architectureLayers.length > 0 && (
                        <section>
                            <h2 className="text-2xl font-semibold mb-10 text-center">
                                System Architecture
                            </h2>

                            <div className="flex flex-col items-center gap-6">
                                {project.architectureLayers.map((layer, i) => (
                                    <div
                                        key={i}
                                        className="w-full max-w-md text-center"
                                    >
                                        {/* Layer Title */}
                                        <div className="text-sm text-gray-500 mb-2 uppercase tracking-wide">
                                            {layer.title}
                                        </div>

                                        {/* Layer Box */}
                                        <div className="bg-white/5 border border-gray-800 rounded-2xl p-4 space-y-1 backdrop-blur-sm">
                                            {layer.items.map((item, j) => (
                                                <div
                                                    key={j}
                                                    className="text-sm text-gray-200"
                                                >
                                                    {item}
                                                </div>
                                            ))}
                                        </div>

                                        {/* Arrow */}
                                        {i !==
                                            project.architectureLayers.length -
                                                1 && (
                                            <div className="text-gray-600 text-xl mt-4">
                                                ↓
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                {project.decisions && project.decisions.length > 0 && (
                    <section>
                        <h2 className="text-xl font-semibold text-white mb-2">
                            Key Decisions
                        </h2>
                        <ul className="text-gray-400 space-y-1">
                            {project.decisions.map((item, i) => (
                                <li key={i}>• {item}</li>
                            ))}
                        </ul>
                    </section>
                )}

                {/* Contribution */}
                <section>
                    <h2 className="text-xl font-semibold text-white mb-2">
                        My Contribution
                    </h2>
                    <div className="whitespace-pre-wrap">
                        <p className="text-gray-400">{project.contribution}</p>
                    </div>
                </section>

                {/* Technical */}
                <section>
                    <h2 className="text-xl font-semibold text-white mb-2">
                        Technical Details
                    </h2>
                    <ul className="text-gray-400 space-y-1">
                        {project.technical.map((item, i) => (
                            <li key={i}>• {item}</li>
                        ))}
                    </ul>
                </section>

                {/* Challenges */}
                <section>
                    <h2 className="text-xl font-semibold text-white mb-2">
                        Challenges
                    </h2>
                    <ul className="text-gray-400 space-y-1">
                        {project.challenges.map((item, i) => (
                            <li key={i}>• {item}</li>
                        ))}
                    </ul>
                </section>

                {/* highlights */}
                {project.highlights && project.highlights.length > 0 && (
                    <section>
                        <h2 className="text-xl font-semibold text-white mb-2">
                            Highlights
                        </h2>
                        <ul className="text-gray-400 space-y-1">
                            {project.highlights.map((item, i) => (
                                <li key={i}>• {item}</li>
                            ))}
                        </ul>
                    </section>
                )}

                {/* examples */}
                {project.examples && project.examples.length > 0 && (
                    <section>
                        <h2 className="text-xl font-semibold mb-4">
                            Code Snippets
                        </h2>

                        <div className="space-y-8">
                            {project.examples.map((example, i) => (
                                <div key={i}>
                                    {example.title && (
                                        <h3 className="text-lg font-medium mb-2">
                                            {example.title}
                                        </h3>
                                    )}

                                    {example.description && (
                                        <p className="text-gray-400 mb-4">
                                            {example.description}
                                        </p>
                                    )}

                                    <pre className="bg-gray-900 p-4 rounded-lg text-sm overflow-x-auto border border-gray-800">
                                        {" "}
                                        {example.code}
                                    </pre>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

export default ProjectDetail;
