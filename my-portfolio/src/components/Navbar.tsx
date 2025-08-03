// src/components/Navbar.tsx
"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

const Navbar = () => {
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const onScroll = () => {
			setScrolled(window.scrollY > 20);
		};
		window.addEventListener("scroll", onScroll);
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	return (
		<nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/70 dark:bg-background/70 border-b border-gray-200 dark:border-gray-800 transition">
			<div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
				<span className="text-xl font-semibold text-primary">Divya</span>
				<div className="space-x-6 hidden md:flex text-gray-800 dark:text-white">
					<a href="#about" className="hover:underline">
						About
					</a>
					<a href="#projects" className="hover:underline">
						Projects
					</a>
					<a href="#contact" className="hover:underline">
						Contact
					</a>
				</div>
			</div>
		</nav>
	);
};

export default Navbar;
