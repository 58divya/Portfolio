// src/components/Footer.tsx
const Footer = () => {
	return (
		<footer className="bg-gray-100 dark:bg-gray-800 text-center py-6">
			<p className="text-sm text-gray-600 dark:text-gray-400">
				&copy; {new Date().getFullYear()} Divya. All rights reserved.
			</p>
			<div className="flex justify-center space-x-4 mt-2">
				<a
					href="https://github.com/your-username"
					target="_blank"
					className="hover:underline"
				>
					GitHub
				</a>
				<a
					href="https://linkedin.com/in/your-profile"
					target="_blank"
					className="hover:underline"
				>
					LinkedIn
				</a>
			</div>
		</footer>
	);
};

export default Footer;
