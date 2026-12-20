// import styling
import "../components/navbar.css";

// import React Bits Gooey Nav
import GooeyNav from "../component/GooeyNav";
// import "../../@components/GooeyNav.css";

import { useEffect, useState } from "react";

import navLogo from "../assets/navLogo1.svg";

const items = [
	{ label: "Overview", href: "#overview" },
	{ label: "Projects", href: "#projects" },
	{ label: "Contact", href: "#contact" },
];

function Navbar() {
	const [activeIndex, setActiveIndex] = useState(-1);

	useEffect(() => {
		const home = document.querySelector(".home");
		if (!home) return;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue;

					const index = items.findIndex(
						(item) => item.href === `#${entry.target.id}`,
					);
					if (index !== -1) setActiveIndex(index);
				}
			},
			{
				root: home,
				rootMargin: "-40% 0px -50% 0px",
			},
		);

		items.forEach(({ href }) => {
			const section = document.querySelector(href);
			if (section) observer.observe(section);
		});

		return () => observer.disconnect();
	}, []);

	const scrollToTop = () => {
		document.querySelector(".home")?.scrollTo({ top: 0, behavior: "smooth" });
	};

	return (
		<div className="navbar">
			<button className="logo" onClick={scrollToTop}>
				<img src={navLogo} alt="" />
				<h2>RCVE</h2>
			</button>
			<GooeyNav
				items={items}
				activeIndex={activeIndex}
				initialActiveIndex={-1}
				theme="dark"
				size="md"
				frame={false}
				particleCount={1}
				spread={56}
				animationTime={600}
				timeVariance={300}
				gooeyness={0.5}
				wobble={0.5}
				hoverEffect={true}
				// onChange={(index, item) => console.log(index, item.label)}
				onChange={(index) => setActiveIndex(index)}
			/>
		</div>
	);
}

export default Navbar;
