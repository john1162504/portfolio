import ProjectCard from "../components/ProjectCard";

const Projects = () => {
    const projects = [
        {
            title: "Green Thumb",
            slug: "green-thumb",
            description:
                "University of Canterbury SENG302 team project — a full-stack job marketplace connecting users with contractors, built by a team of eight using Scrum.",
            github: "https://github.com/john1162504/GreenThumb",
            tech: [
                "Java",
                "Spring Boot",
                "Thymeleaf",
                "JavaScript",
                "MariaDB",
                "MySQL",
            ],
            featured: true,
            team: true,
            highlights: [
                "Built address autocomplete with debounced input and reusable Spring AOP rate limiting",
                "Extended a base user model into specialised Contractor and User roles",
                "Implemented a scheduled retry fallback for Azure content moderation",
                "Delivered features across frontend and backend within a shared Agile codebase",
            ],
        },
        {
            title: "Multiplayer Card Game",
            slug: "multiplayer-card-game",
            description:
                "A real-time multiplayer card game with a custom server-authoritative engine, deployed live and playable in the browser.",
            tech: ["React", "TypeScript", "Node.js", "Express", "Socket.IO"],
            github: "https://github.com/john1162504/DefinitelyNotUNONoMercy",
            demo: "https://definitelynotunonomercy-1.onrender.com",
            highlights: [
                "Designed a centralised game controller for turn logic, draw stacking, and rule validation",
                "Implemented session-based player identity to handle reconnections reliably",
                "Synchronised game state across clients via WebSocket events",
                "Deployed full-stack application to Render with environment-aware configuration",
            ],
        },
        {
            title: "Personal Finance Tracker",
            slug: "personal-finance-tracker",
            description:
                "A TypeScript monorepo for tracking expenses, with a production-oriented backend architecture, JWT authentication, and shared validation schemas.",
            tech: [
                "React",
                "TypeScript",
                "Express",
                "Prisma",
                "PostgreSQL",
                "Zod",
            ],
            github: "https://github.com/john1162504/expense-tracker",
            highlights: [
                "Structured backend with repository, service, and controller layers",
                "Implemented JWT access and refresh token flow with persistent login",
                "Shared Zod schemas across client and server for consistent validation",
                "Wrote unit and integration tests for auth, middleware, and utilities",
            ],
        },
    ];

    return (
        <section id="projects" className="py-28 px-6 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12">Projects</h2>
            <div className="grid md:grid-cols-1 gap-10">
                {projects.map((project) => (
                    <ProjectCard key={project.slug} {...project} />
                ))}
            </div>
        </section>
    );
};

export default Projects;
