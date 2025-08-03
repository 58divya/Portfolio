// src/components/ProjectCard.tsx
type ProjectProps = {
	title: string;
	description: string;
	image: string;
	link: string;
};

const ProjectCard = ({ title, description, image, link }: ProjectProps) => {
	return (
		<a
			href={link}
			target="_blank"
			className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
		>
			<img src={image} alt={title} className="w-full h-48 object-cover" />
			<div className="p-6">
				<h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
					{title}
				</h3>
				<p className="text-gray-600 dark:text-gray-300 text-sm">
					{description}
				</p>
			</div>
		</a>
	);
};

export default ProjectCard;
