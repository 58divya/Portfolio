// src/components/HeroSection.tsx
import React from "react";

const HeroSection = () => {
	return (
		<>
			<section className="relative min-h-screen flex items-center bg-white dark:bg-gray-950">
				<div className="max-w-7xl mx-auto px-6 z-10 text-left">
					<h1 className="text-5xl font-bold mb-4 text-gray-900 dark:text-white">
						Hi, I’m Divya 👋
					</h1>
					<p className="text-xl text-gray-700 dark:text-gray-300">
						Creative Developer • Problem Solver • Innovator
					</p>
					<a
						href="#projects"
						className="mt-8 inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition"
					>
						View My Work
					</a>
				</div>
			</section>
		</>
	);
};
export default HeroSection;
