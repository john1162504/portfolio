import { Link } from "react-router-dom";

type ProjectCardProps = {
    title: string;
    slug: string;
    description: string;
    tech: string[];
    github?: string;
    demo?: string;
    highlights?: string[];
    featured?: boolean;
    team?: boolean;
};

const ProjectCard = ({
    title,
    slug,
    description,
    tech,
    github,
    demo,
    highlights = [],
    featured = false,
    team = false,
}: ProjectCardProps) => {

    return (
        <Link
            to={`/projects/${slug}`}
            className={`group block rounded-2xl p-6 border bg-white/5 hover:bg-white/10 transition-all duration-300
      ${
          featured ? "border-white/20" : "border-gray-800 hover:border-gray-600"
      }`}
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold group-hover:text-white transition">
                    {title}
                </h3>

                <div className="flex gap-2 text-xs">
                    {featured && (
                        <span className="bg-white text-black px-2 py-1 rounded">
                            Featured
                        </span>
                    )}
                    {team && (
                        <span className="bg-gray-700 px-2 py-1 rounded">
                            Team
                        </span>
                    )}
                </div>
            </div>

            {/* Description */}
            <p className="text-gray-400 mb-4">{description}</p>

            {/* Highlights */}
            {highlights.length > 0 && (
                <ul className="text-sm text-gray-400 mb-4 space-y-1">
                    {highlights.map((h, i) => (
                        <li key={i}>• {h}</li>
                    ))}
                </ul>
            )}

            {/* Tech */}
            <div className="flex flex-wrap gap-2 mb-5">
                {tech.map((t) => (
                    <span
                        key={t}
                        className="text-xs bg-gray-800 px-2 py-1 rounded"
                    >
                        {t}
                    </span>
                ))}
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-between mt-4">
                <div className="flex gap-4">
                    {demo && (
                        <a
                            href={demo}
                            target="_blank"
                            onClick={(e) => e.stopPropagation()}
                            className="text-sm font-medium text-white hover:underline"
                        >
                            Live Demo
                        </a>
                    )}

                    {github && (
                        <a
                            href={github}
                            target="_blank"
                            onClick={(e) => e.stopPropagation()}
                            className="text-sm text-gray-400 hover:text-white transition"
                        >
                            GitHub
                        </a>
                    )}
                </div>

                <span className="text-sm text-gray-400 group-hover:text-white transition">
                    View Details →
                </span>
            </div>
        </Link>
    );
};

export default ProjectCard;
