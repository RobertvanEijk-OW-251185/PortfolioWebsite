// import styling
import "../components/navbar.css";

// import React Bits Gooey Nav
import GooeyNav from "../component/GooeyNav";
// import "../../@components/GooeyNav.css";

function Navbar() {
	const items = [
		{ label: "Overview", href: "#overview" },
		{ label: "Projects", href: "#projects" },
		{ label: "Contact", href: "#contact" },
	];

	return (
		<div className="navbar">
			<button className="logo">
				<h2>RCVE</h2>
			</button>
			<GooeyNav
				items={items}
				initialActiveIndex={0}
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
				onChange={(index, item) => console.log(index, item.label)}
			/>
		</div>
	);
}

export default Navbar;
