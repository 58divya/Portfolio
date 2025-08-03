// src/components/ContactSection.tsx
"use client";

import { useState } from "react";

const ContactSection = () => {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		message: "",
	});
	const [isSubmitted, setIsSubmitted] = useState(false);

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		// Optional: Send data to API route or email service here
		setIsSubmitted(true);
	};

	return (
		<section id="contact" className="bg-gray-50 dark:bg-gray-900 py-24 px-6">
			<div className="max-w-xl mx-auto text-center">
				<h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
					Contact Me
				</h2>

				{isSubmitted ? (
					<p className="text-green-500 text-lg">Thanks for reaching out!</p>
				) : (
					<form onSubmit={handleSubmit} className="space-y-6 text-left">
						<div>
							<label className="block text-gray-700 dark:text-gray-300">
								Name
							</label>
							<input
								name="name"
								type="text"
								required
								onChange={handleChange}
								className="w-full mt-1 px-4 py-2 rounded-md border dark:bg-gray-800 dark:border-gray-600 dark:text-white"
							/>
						</div>
						<div>
							<label className="block text-gray-700 dark:text-gray-300">
								Email
							</label>
							<input
								name="email"
								type="email"
								required
								onChange={handleChange}
								className="w-full mt-1 px-4 py-2 rounded-md border dark:bg-gray-800 dark:border-gray-600 dark:text-white"
							/>
						</div>
						<div>
							<label className="block text-gray-700 dark:text-gray-300">
								Message
							</label>
							<textarea
								name="message"
								rows={4}
								required
								onChange={handleChange}
								className="w-full mt-1 px-4 py-2 rounded-md border dark:bg-gray-800 dark:border-gray-600 dark:text-white"
							/>
						</div>
						<button
							type="submit"
							className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
						>
							Send Message
						</button>
					</form>
				)}
			</div>
		</section>
	);
};

export default ContactSection;
