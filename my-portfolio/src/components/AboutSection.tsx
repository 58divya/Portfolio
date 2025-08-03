// src/components/AboutSection.tsx
const AboutSection = () => {
	return (
		<section
			id="about"
			className="py-24 min-h-screen bg-white dark:bg-gray-950 px-6"
		>
			<div className="max-w-4xl mx-auto text-center">
				<img
					src="/images/profile.jpg" // Place a profile image in public/images/
					alt="Profile"
					className="w-32 h-32 mx-auto rounded-full mb-6 border-4 border-primary"
				/>
				<h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
					About Me
				</h2>
				<p className="text-gray-700 dark:text-gray-300 leading-relaxed">
					I'm Divya, a passionate developer who loves solving problems with
					elegant code and user-focused design. My work spans full-stack web
					development, machine learning, and UI/UX design.
				</p>
			</div>
		</section>
	);
};

export default AboutSection;
