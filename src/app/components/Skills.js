export default function Skills() {
    const skillCategories = [
        {
            name: "Frontend",
            skills: [
                { name: "HTML5" },
                { name: "CSS3/SCSS" },
                { name: "JavaScript" },
                { name: "React" },
                { name: "Next.js" },
                { name: "TypeScript" },
                { name: "Tailwind CSS" },
                { name: "Bootstrap" },
                { name: "Axios" },
            ],
        },
        {
            name: "Tools & Others",
            skills: [
                { name: "Git/GitHub" },
                { name: "Jest" },
                { name: "Figma" },
                { name: "Responsive Design" },
                { name: "Performance Optimization" },
                { name: "Material Ui" },
                { name: "PostMan" },
                { name: "Xano backend" },
            ],
        },
        {
            name: "Backend",
            skills: [
                { name: "Node.js" },
                { name: "Express.js" },
                { name: "MongoDB" },
                { name: "RESTful APIs" },
                { name: "Mongoose" },
                { name: "Render"}
            ],
        },
    ];

    return (
        <section id="skills" className="py-20">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white">
                    My <span className="text-blue-600">Skills</span>
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-5xl mx-auto">
                    {skillCategories.map((category, index) => (
                        <div
                            key={index}
                            className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md"
                        >
                            <h3 className="text-xl font-semibold mb-6 text-center text-gray-800 dark:text-white">
                                {category.name}
                            </h3>
                            <div className="space-y-6">
                                {category.skills.map((skill, skillIndex) => (
                                    <div key={skillIndex}>
                                        <div className="flex items-start mb-1">
                                            <span className="text-gray-700 dark:text-gray-300 font-semibold text-lg">
                                                {skill.name}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
