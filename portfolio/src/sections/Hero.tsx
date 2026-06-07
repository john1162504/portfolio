const Hero = () => {
    return (
        <section className="min-h-screen flex items-center justify-center px-6">
            <div className="max-w-3xl text-center">
                <p className="text-gray-500 mb-4 tracking-wide uppercase text-sm">
                    Computer Science Graduate — University of Canterbury
                </p>

                <h1 className="text-5xl md:text-6xl font-semibold mb-4 leading-tight">
                    John Chan
                </h1>

                <p className="text-sm text-gray-500 mb-6">
                    Christchurch, New Zealand 🇳🇿
                </p>

                <p className="text-gray-400 leading-relaxed mb-10">
                    I am a recent computer science graduate seeking a graduate
                    software engineering role in Christchurch. I enjoy
                    understanding how systems work, tracing problems to their
                    root cause, and refining solutions until they behave
                    reliably under real-world conditions — from team-built
                    platforms to systems I have designed and shipped on my own.
                </p>

                <div className="flex gap-4 justify-center">
                    <a
                        href="#projects"
                        className="px-6 py-3 rounded-xl bg-white text-black font-medium hover:bg-gray-200 transition"
                    >
                        View Projects
                    </a>

                    <a
                        href="https://github.com/john1162504"
                        target="_blank"
                        className="px-6 py-3 rounded-xl border border-gray-700 hover:border-gray-500 transition"
                    >
                        GitHub
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
