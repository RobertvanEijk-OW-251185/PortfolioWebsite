// Page Styling
import "./index.css";

// component imports
import Navbar from "./components/navbar";
import GradientASCII from "./component/GradientASCII";
import RotatingText from "./component/RotatingText";
import TechText from "./component/TechText";
import PixelCard from "./component/PixelCard";
import PatternWaves from "./component/PatternWaves";

// image imports
import heroImage from "./assets/heroImg.png";
import gitHubIcon from "./assets/gitHubIcon.svg";
import navLogo from "./assets/navLogo1.svg";

// icon imports
import {
	FaGithub,
	FaFigma,
	FaBehance,
	FaEnvelope,
	FaLinkedin,
} from "react-icons/fa";

// import react stuff
import { useState, useEffect } from "react";

// variables for github
const USERNAME = "RobertvanEijk-OW-251185";
const TARGET_REPOS = [
	"MyPokemonWebApp",
	"Retro-Rat",
	"hollowEmber",
	"DV200_Theme_4_SpottyBird",
];

function App() {
	// Fetch Github repo's
	const [repos, setRepos] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const controller = new AbortController();

		async function fetchSpecifiedRepos() {
			try {
				setLoading(true);
				setError(null);

				const results = await Promise.all(
					TARGET_REPOS.map(async (repoName) => {
						const response = await fetch(
							`https://api.github.com/repos/${USERNAME}/${repoName}`,
							{ signal: controller.signal },
						);

						if (!response.ok) {
							const body = await response.json().catch(() => null);

							throw new Error(
								`${repoName}: ${response.status} ${response.statusText}` +
									(body?.message ? ` — ${body.message}` : ""),
							);
						}

						return response.json();
					}),
				);

				setRepos(results);
			} catch (err) {
				if (err.name !== "AbortError") {
					setError(err.message);
				}
			} finally {
				setLoading(false);
			}
		}
		fetchSpecifiedRepos();

		return () => controller.abort();
	}, []);

	const truncateText = (text, limit = 200) => {
		if (text.length <= limit) return text;

		return `${text.slice(0, limit).trimEnd()}...`;
	};

	return (
		<div className="home">
			<Navbar></Navbar>
			<section className="heroSection" id="hero">
				<div className="hero-ascii" aria-hidden="true">
					<GradientASCII
						colors={["#cba6f7", "#89b4fa", "#94e2d5"]}
						shape="rise"
						characters="·:+*#"
						cellSize={18}
						density={0.7}
						glyphOpacity={0.34}
						glow={0.18}
						depthOfField={0.45}
						flicker={0.08}
						softness={0.72}
						scale={1.12}
						flow={0.18}
						speed={0.24}
						gradientOpacity={0.42}
						grain={0.04}
						variation={0.3}
						mouseInteraction
						scrambleRadius={0.16}
						clickEffect="wave"
						intro
					/>
				</div>
				<div className="heroText">
					<div className="extraInfoTxt">
						<div className="greenCircleSml"></div>
						<p>AVAILABLE FOR SELECT PROJECTS</p>
					</div>
					<div className="rotatingTextSection">
						<span className="heroH1">I build digital </span>
						<span className="heroH1">things that feel </span>
						{/* <span className="heroH1 rotatingText">beautiful.</span> */}

						<RotatingText
							className="heroH1 rotatingText"
							texts={["thoughtful.", "functional.", "effective.", "beautiful."]}
							effect="slide"
							direction="up"
							highlight={true}
							highlightColor="#a955f700"
							staggerFrom="last"
							staggerDuration={0.025}
							splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
							rotationInterval={3200}
						/>
					</div>
					<p>
						I’m Robert, a product-minded developer and UX designer turning
						complex problems into useful, human experiences.
					</p>
					<div style={{ width: "100%", height: "2rem" }}>
						<TechText
							text="CODE / DESIGN"
							fontFamily="DM Mono"
							fontWeight={500}
							fontSize={38}
							letterSpacing={1}
							color="#6c7086"
							accentColor="#cba6f7"
							align="left"
							reach={120}
							softness={0.65}
							dashLength={6}
							dashGap={5}
							reveal="area"
							specks={0.18}
							labels={false}
							draggable
							bounce={0.42}
							sweep
							speed={0.8}
							clickKick
							intro="assemble"
							introDuration={1.25}
							guides={false}
						/>
					</div>
					<div className="heroActionBtns">
						<button className="actionBtn1">
							<p>Explore My Work →</p>
						</button>
						<a
							className="gitHubLink"
							href="https://github.com/RobertvanEijk-OW-251185"
							target="_blank"
							rel="noopener noreferrer">
							<FaGithub />
							<p>My Github</p>
						</a>
					</div>
				</div>
				<div className="heroCodeBlockImage">
					<img src={heroImage} alt="Hero" />
				</div>
			</section>
			<section className="aboutMe" id="overview">
				<div className="aboutMeContainer">
					<div className="aboutMeLeft">
						<p>A LITTLE ABOUT ME</p>
					</div>
					<div className="aboutMeRight">
						<h1>Equal parts systems thinker and detail obsessive.</h1>
						<p>
							I sit where engineering and design overlap. That means I can take
							man idea from a messy whiteboard to a polished, production-ready
							experience — while keeping the humans using it at the center.
						</p>
						<div className="aboutMeInfoBlocks">
							<div className="aboutMeInfoBlock">
								<h3>01</h3>
								<h2>Start with Why?</h2>
								<p>Good questions prevent expensive answers.</p>
							</div>
							<div className="aboutMeInfoBlock">
								<h3>02</h3>
								<h2>Make it clear</h2>
								<p>Clarity is the foundation of great experiences</p>
							</div>
							<div className="aboutMeInfoBlock">
								<h3>03</h3>
								<h2>Sweat the details</h2>
								<p>Small moments are where the trust gets built</p>
							</div>
						</div>
					</div>
				</div>
			</section>
			<div className="horizontalDivider"></div>
			<section className="projects" id="projects">
				<div className="devProjects">
					<p>SELECTED WORK</p>
					<div className="projectsTitles">
						<h1>Projects with a point of view</h1>
						<p>
							A mix of shipped code, product thinking, and interfaces built to
							make a difference.
						</p>
					</div>
					<div className="projectsSubTitles">
						<div className="projectHeal">
							<div className="projectsIconDV">
								<FaGithub className="githubIcon" />
							</div>
							<div className="projectTitles">
								<h2>Code & Open Source</h2>
								<p>Things I’ve built, shipped, and occasionally broken.</p>
							</div>
						</div>
						<div className="hyperLink">
							<a href="https://github.com/RobertvanEijk-OW-251185">
								<p>View on GitHub →</p>
							</a>
						</div>
					</div>
					<div className="projectsSelf">
						{loading && <p>Loading repositories...</p>}

						{error && <p>Could not load GitHub projects: {error}</p>}

						{repos.map((repo) => (
							<PixelCard
								className="devProjectCard"
								key={repo.id}
								colors={["#f8fafc", "#f1f5f9", "#cbd5e1"]}
								glowColor="#cbd5e1"
								shape="diamond"
								origin="pointer"
								gap={5}
								pixelSize={2}
								speed={35}
								revealDuration={750}
								spotlight={0.2}
								glow={0.5}
								opacity={0.25}
								fade={0.75}
								trigger="hover"
								radius={20}
								clickPulse
								intro
								theme="dark">
								<article className="githubProject">
									{/* <p className="githubProjectLabel">
										{repo.language || "Project"}
									</p> */}

									<div className="projectInfo">
										<h2>{repo.name}</h2>
										<p className="githubProjectDescription">
											{truncateText(
												repo.description || "No description available.",
												200,
											)}
										</p>
									</div>

									<div className="githubProjectMeta">
										<a href={repo.html_url} target="_blank" rel="noreferrer">
											Repository →
										</a>
									</div>
								</article>
							</PixelCard>
						))}
					</div>
				</div>
				<div className="uxProjects">
					<div className="projectsSubTitles">
						<div className="projectHeal">
							<div className="projectsIconFigma">
								<FaFigma className="figmaIcon" />
							</div>
							<div className="projectTitles">
								<h2>UX Design</h2>
								<p>Research-led case studies, from ambiguity to impact.</p>
							</div>
						</div>
						<div className="hyperLink">
							<a href="">
								<p>View on Behance →</p>
							</a>
						</div>
					</div>
					<div className="projectsSelf">
						<PixelCard
							colors={["#f8fafc", "#f1f5f9", "#cbd5e1"]}
							glowColor="#cbd5e1"
							shape="diamond"
							origin="pointer"
							gap={5}
							pixelSize={2}
							speed={35}
							revealDuration={750}
							spotlight={0.2}
							glow={0.5}
							opacity={0.25}
							fade={0.75}
							trigger="hover"
							radius={20}
							clickPulse
							intro
							theme="dark"
						/>
						<PixelCard
							colors={["#f8fafc", "#f1f5f9", "#cbd5e1"]}
							glowColor="#cbd5e1"
							shape="diamond"
							origin="pointer"
							gap={5}
							pixelSize={2}
							speed={35}
							revealDuration={750}
							spotlight={0.2}
							glow={0.5}
							opacity={0.25}
							fade={0.75}
							trigger="hover"
							radius={20}
							clickPulse
							intro
							theme="dark"
						/>
						<PixelCard
							colors={["#f8fafc", "#f1f5f9", "#cbd5e1"]}
							glowColor="#cbd5e1"
							shape="diamond"
							origin="pointer"
							gap={5}
							pixelSize={2}
							speed={35}
							revealDuration={750}
							spotlight={0.2}
							glow={0.5}
							opacity={0.25}
							fade={0.75}
							trigger="hover"
							radius={20}
							clickPulse
							intro
							theme="dark"
						/>
						<PixelCard
							colors={["#f8fafc", "#f1f5f9", "#cbd5e1"]}
							glowColor="#cbd5e1"
							shape="diamond"
							origin="pointer"
							gap={5}
							pixelSize={2}
							speed={35}
							revealDuration={750}
							spotlight={0.2}
							glow={0.5}
							opacity={0.25}
							fade={0.75}
							trigger="hover"
							radius={20}
							clickPulse
							intro
							theme="dark"
						/>
					</div>
				</div>
			</section>
			<div className="horizontalDivider"></div>
			<section className="contact" id="contact">
				<div className="contactContainer">
					<h3>LET’S MAKE SOMETHING GOOD</h3>
					<h1>Have a problem worth solving?</h1>
					<p className="ctaSectionText">
						I’m always happy to talk through an idea, a project, or an
						interesting challenge.
					</p>
					<button className="ctaBtn">
						<FaEnvelope className="ctaBtnIcon" />
						<h2>email@gmail.com</h2>
					</button>
				</div>
			</section>
			<section className="footer">
				<div className="footerContainer">
					<div className="footerLeft">
						<button className="logo">
							<img src={navLogo} alt="" />
							<h2>RCVE</h2>
						</button>
					</div>
					<div className="footerMiddle">
						<p>Designed & built with intention. © 2025 Robert van Eijk.</p>
					</div>
					<div className="footerRight">
						<button className="footerLink FLGitHub">
							<FaGithub className="flIcon" />
						</button>
						<button className="footerLink FLBehance">
							<FaBehance className="flIcon" />
						</button>
						<button className="footerLink FLLinkedIn">
							<FaLinkedin className="flIcon" />
						</button>
						<button className="footerLink FLEnvelope">
							<FaEnvelope className="flIcon" />
						</button>
					</div>
				</div>
			</section>
			<div className="bgPatternWaves" aria-hidden="true">
				<PatternWaves
					preset="silk"
					color="#f5c2e7"
					backgroundColor="#1c1727"
					fade="edges"
					interactive={true}
					cursorSize={10}
					cursorStrength={0.1}
					pattern="glyph"
					wave="silk"
					spacing={5}
					markSize={0.65}
					depth={0.9}
					light={0}
					shine={0.5}
					contrast={2.5}
					speed={0.1}
					scale={0.9}
					direction={11}
					opacity={1}
					fadeSize={1}
					characters=".:-=+*#%@"
					intro
					paused={false}
				/>
			</div>
		</div>
	);
}

export default App;
