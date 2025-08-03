// src/components/ProjectsSection.tsx
import ProjectCard from "./ProjectCard";

const ProjectsSection = () => {
	const projects = [
		{
			title: "WhanauTech",
			description:
				"A healthcare support tool designed for New Zealand hospitals.",
			image: "/images/whanautech.png", // Add this image in public/images/
			link: "https://github.com/your-username/whanautech",
		},
		{
			title: "Robotic Arm",
			description: "A mechanical arm controlled via custom UI and sensors.",
			image: "/images/roboticarm.png",
			link: "https://github.com/your-username/robotic-arm",
		},
		{
			title: "Image Classifier",
			description: "An ML-powered image classification web app.",
			image: "/images/imageclassifier.png",
			link: "https://github.com/your-username/image-classifier",
		},
	];

	return (
		<section className="relative min-h-screen bg-gray-100 dark:bg-gray-900 z-10">
			{/* Content */}
			<div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
				<h2 className="text-4xl font-bold mb-12 text-center text-gray-900 dark:text-white">
					My Projects
				</h2>
				{/* Your actual project cards go here */}
				<div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
					{projects.map((project, index) => (
						<ProjectCard key={index} {...project} />
					))}
				</div>
			</div>
		</section>
	);
};
export default ProjectsSection;
