"use client";

import ProjectCard from "@/components/ProjectCard";

export default function Projects() {
	const projects = [
		{
			title: "WhanauTech",
			description:
				"A healthcare app designed to help New Zealand hospitals manage family communication and patient updates efficiently.",
			link: "#",
		},
		{
			title: "Robotic Arm",
			description:
				"A custom-built robotic arm project demonstrating precision control and automation using microcontrollers.",
			link: "#",
		},
		{
			title: "Image Classification App",
			description:
				"A deep learning-based web app that classifies images using a custom-trained CNN.",
			link: "#",
		},
	];

	return (
		<div>
			<h1 className="text-3xl font-bold mb-6">My Projects</h1>
			<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
				{projects.map((project) => (
					<ProjectCard
						key={project.title}
						title={project.title}
						description={project.description}
						link={project.link}
					/>
				))}
			</div>
		</div>
	);
}
