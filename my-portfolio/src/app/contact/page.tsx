export default function Contact() {
	return (
		<div className="space-y-6 max-w-xl mx-auto">
			<h1 className="text-3xl font-bold">Contact Me</h1>
			<p className="text-gray-800">
				Feel free to reach out — whether you want to collaborate, ask a
				question, or just say hello.
			</p>

			<ul className="space-y-2 text-gray-800">
				<li>
					📧 Email:{" "}
					<a
						href="mailto:your.email@example.com"
						className="text-blue-600 underline"
					>
						your.email@example.com
					</a>
				</li>
				<li>
					💼 LinkedIn:{" "}
					<a
						href="https://www.linkedin.com/in/your-profile"
						className="text-blue-600 underline"
						target="_blank"
						rel="noopener noreferrer"
					>
						linkedin.com/in/your-profile
					</a>
				</li>
				<li>
					💻 GitHub:{" "}
					<a
						href="https://github.com/yourusername"
						className="text-blue-600 underline"
						target="_blank"
						rel="noopener noreferrer"
					>
						github.com/yourusername
					</a>
				</li>
			</ul>
		</div>
	);
}
