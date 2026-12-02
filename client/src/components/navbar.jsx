// import styling
import "../components/navbar.css";

function Navbar() {
	return (
		<div className="navbar">
			<div className="logo"></div>
			<div className="navButtons">
				<button className="aboutBtn">
					<p>About</p>
				</button>
				<button className="devProjectsBtn">
					<p>Dev</p>
				</button>
				<button className="uxProjectsBtn">
					<p>UX</p>
				</button>
				<button className="contactMeBtn">
					<p>Contact</p>
				</button>
			</div>
		</div>
	);
}

export default Navbar;
