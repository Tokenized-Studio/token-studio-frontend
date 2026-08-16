import { Icon } from "@stellar/design-system"
import { motion, useInView } from "framer-motion"
import React, { useState, useEffect, useRef } from "react"
import { Helmet } from "react-helmet"
import { Link } from "react-router-dom"
import { useWallet } from "../hooks/useWallet"

const WHY_STELLAR = [
	{
		icon: "⚡",
		title: "Super Fast & Cheap",
		description:
			"Deploy and transfer tokens on Stellar in under 5 seconds with fees costing less than a hundredth of a cent.",
	},
	{
		icon: "🛡️",
		title: "Advanced Auth Controls",
		description:
			"Build regulated assets with flags like Auth Required, Auth Revocable, and Clawback Enabled directly in the protocol.",
	},
	{
		icon: "🧩",
		title: "Soroban Smart Contracts",
		description:
			"Extend your tokens with custom WASM smart contracts using Stellar's native rust-based contract engine.",
	},
]

const STEPS = [
	{
		step: "01",
		title: "Connect Wallet",
		description:
			"Use Freighter, Albedo, or other popular Stellar wallets with our native integration.",
		icon: "🔌",
	},
	{
		step: "02",
		title: "Configure Token",
		description:
			"Choose supply, toggle advanced flags (mint/burn/clawback), and add metadata.",
		icon: "⚙️",
	},
	{
		step: "03",
		title: "Deploy instantly",
		description:
			"Generate parameters and publish your token to the Stellar network with a single signature.",
		icon: "🚀",
	},
]

const STATS = [
	{ label: "Avg. Tx Speed", value: "< 5s" },
	{ label: "Avg. Fee", value: "< $0.001" },
	{ label: "Token Types", value: "2" },
	{ label: "Network Uptime", value: "99.99%" },
]

const TESTIMONIALS = [
	{
		quote:
			"TokenStudio made deploying our loyalty token in 10 minutes. No devs needed.",
		author: "Alex T.",
		role: "Startup Founder",
		avatar: "AT",
	},
	{
		quote:
			"The interactive sandbox helped me understand Soroban before spending a single XLM.",
		author: "Maria S.",
		role: "DeFi Researcher",
		avatar: "MS",
	},
	{
		quote:
			"Best no-code token deployment tool for Stellar I've come across. Period.",
		author: "James K.",
		role: "Community Builder",
		avatar: "JK",
	},
]

/** Animated count-up hook */
function useCountUp(
	target: number,
	duration: number = 1500,
	start: boolean = true,
) {
	const [count, setCount] = useState(0)
	useEffect(() => {
		if (!start) return
		const startTime = performance.now()
		const tick = (now: number) => {
			const progress = Math.min((now - startTime) / duration, 1)
			setCount(Math.floor(progress * target))
			if (progress < 1) requestAnimationFrame(tick)
		}
		requestAnimationFrame(tick)
	}, [target, duration, start])
	return count
}

const Home: React.FC = () => {
	const { address } = useWallet()
	const [demoName, setDemoName] = useState("My Awesome Token")
	const [demoTicker, setDemoTicker] = useState("MAT")
	const [demoSupply, setDemoSupply] = useState("10,000,000")
	const [demoType, setDemoType] = useState<"classic" | "soroban">("soroban")
	const [demoFlags, setDemoFlags] = useState({
		mintable: true,
		burnable: true,
		clawback: false,
	})
	const [activeTestimonial, setActiveTestimonial] = useState(0)

	// Stats section in-view animation
	const statsRef = useRef<HTMLDivElement>(null)
	const statsInView = useInView(statsRef, { once: true, margin: "-100px" })

	// Rotate testimonials
	useEffect(() => {
		const interval = setInterval(() => {
			setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length)
		}, 4000)
		return () => clearInterval(interval)
	}, [])

	const siteUrl = "https://tokenstudio-frontend.vercel.app"
	const title = "TokenStudio — Deploy Stellar Tokens Instantly"
	const description =
		"A no-code / low-code dashboard to design, mint, deploy, and manage custom tokens on the Stellar blockchain."

	return (
		<>
			<Helmet>
				<title>{title}</title>
				<meta property="og:title" content={title} />
				<meta property="og:description" content={description} />
				<meta property="og:url" content={siteUrl} />
				<meta name="twitter:card" content="summary_large_image" />
			</Helmet>

			{/* Background glows */}
			<div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
				<div className="absolute top-0 left-1/4 w-[700px] h-[700px] bg-brand-cyan/10 blur-[160px] rounded-full" />
				<div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-brand-blue/10 blur-[160px] rounded-full" />
				<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-brand-purple/5 blur-[120px] rounded-full" />
			</div>

			<div className="w-full max-w-6xl mx-auto px-4 sm:px-8 flex flex-col gap-16 sm:gap-24 pb-24 sm:pb-32">
				{/* HERO */}
				<section className="text-center pt-12 pb-4 flex flex-col items-center gap-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
					{/* Badge */}
					<div className="inline-flex items-center gap-2 px-4 py-1.5 glass rounded-full border border-brand-cyan/20 text-xs font-bold uppercase tracking-widest text-brand-cyan">
						<span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
						Now Live on Stellar Mainnet &amp; Testnet
					</div>

					{/* Logo mark */}
					<div className="w-20 h-20 bg-linear-to-br from-brand-cyan to-brand-blue rounded-3xl flex items-center justify-center font-black text-2xl shadow-2xl shadow-brand-cyan/30 text-white">
						TS
					</div>

					{/* Headline */}
					<div className="flex flex-col gap-3 max-w-3xl">
						<h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight text-gradient leading-[1.05]">
							Stellar Tokens.
						</h1>
						<h2 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight text-white/70 leading-[1.05]">
							Zero Coding Required.
						</h2>
					</div>

					{/* Subtitle */}
					<p className="text-lg md:text-xl text-white/50 max-w-xl leading-relaxed">
						TokenStudio is a visual dashboard to design, deploy, and manage your
						tokens on Stellar. Deploy Soroban or Classic tokens in seconds.
					</p>

					{/* CTA buttons */}
					<div className="flex flex-wrap justify-center gap-4">
						<Link
							to="/create"
							className="iridescent-border px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-105 active:scale-95 transition-transform shadow-xl shadow-brand-cyan/10"
						>
							Create a Token
						</Link>
						<Link
							to="/explorer"
							className="px-10 py-4 glass border border-white/10 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-white/10 hover:scale-105 active:scale-95 transition-all"
						>
							Explore Tokens
						</Link>
					</div>

					{/* Social proof */}
					<div className="flex items-center gap-2 text-xs text-white/30 font-semibold">
						<span className="flex -space-x-1.5">
							{["AT", "MS", "JK"].map((initials, i) => (
								<span
									key={i}
									className="w-6 h-6 rounded-full bg-brand-cyan/20 border border-brand-cyan/30 flex items-center justify-center text-[8px] font-black text-brand-cyan"
								>
									{initials}
								</span>
							))}
						</span>
						Trusted by builders worldwide
					</div>
				</section>

				{/* LIVE STATS TICKER */}
				<section
					ref={statsRef}
					className="grid grid-cols-2 sm:grid-cols-4 gap-4"
				>
					{STATS.map(({ label, value }) => (
						<motion.div
							key={label}
							className="glass-card rounded-2xl border border-white/8 p-5 flex flex-col items-center gap-1 text-center"
							initial={{ opacity: 0, y: 20 }}
							animate={statsInView ? { opacity: 1, y: 0 } : {}}
							transition={{ duration: 0.5 }}
						>
							<span className="text-2xl font-black text-gradient">{value}</span>
							<span className="text-[10px] uppercase tracking-widest font-bold text-white/40">
								{label}
							</span>
						</motion.div>
					))}
				</section>

				{/* INTERACTIVE DEMO WIDGET */}
				<section className="glass-card rounded-[2rem] border border-white/8 p-6 sm:p-10 flex flex-col lg:flex-row gap-10 items-stretch">
					<div className="flex-1 flex flex-col justify-between gap-6">
						<div>
							<span className="text-xs font-black uppercase tracking-[0.25em] text-brand-cyan">
								Interactive Sandbox
							</span>
							<h2 className="text-3xl font-black text-white mt-1">
								Design Your Token Live
							</h2>
							<p className="text-sm text-white/50 mt-2">
								Experiment with flags and configurations. When ready, connect
								your wallet to deploy it on-chain.
							</p>
						</div>

						<div className="space-y-4">
							<div>
								<label className="text-xs uppercase tracking-wider text-white/40 block mb-1">
									Token Name
								</label>
								<input
									type="text"
									value={demoName}
									onChange={(e) => setDemoName(e.target.value)}
									className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-cyan/40 transition-colors"
									placeholder="e.g. My Awesome Token"
								/>
							</div>

							<div className="grid grid-cols-2 gap-4">
								<div>
									<label className="text-xs uppercase tracking-wider text-white/40 block mb-1">
										Ticker Symbol
									</label>
									<input
										type="text"
										value={demoTicker}
										onChange={(e) =>
											setDemoTicker(e.target.value.toUpperCase())
										}
										maxLength={12}
										className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-cyan/40 uppercase transition-colors"
									/>
								</div>
								<div>
									<label className="text-xs uppercase tracking-wider text-white/40 block mb-1">
										Initial Supply
									</label>
									<input
										type="text"
										value={demoSupply}
										onChange={(e) => setDemoSupply(e.target.value)}
										className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-cyan/40 transition-colors"
									/>
								</div>
							</div>

							<div>
								<label className="text-xs uppercase tracking-wider text-white/40 block mb-2">
									Token Engine
								</label>
								<div className="grid grid-cols-2 gap-2">
									<button
										onClick={() => setDemoType("soroban")}
										className={`py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all ${
											demoType === "soroban"
												? "bg-brand-cyan/10 border-brand-cyan/30 text-brand-cyan shadow-[0_0_15px_rgba(0,210,255,0.1)]"
												: "bg-white/5 border-white/10 text-white/60 hover:bg-white/8"
										}`}
									>
										Soroban Smart Token
									</button>
									<button
										onClick={() => setDemoType("classic")}
										className={`py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all ${
											demoType === "classic"
												? "bg-brand-cyan/10 border-brand-cyan/30 text-brand-cyan shadow-[0_0_15px_rgba(0,210,255,0.1)]"
												: "bg-white/5 border-white/10 text-white/60 hover:bg-white/8"
										}`}
									>
										Stellar Classic Asset
									</button>
								</div>
							</div>

							<div>
								<label className="text-xs uppercase tracking-wider text-white/40 block mb-2">
									Advanced Capability
								</label>
								<div className="flex flex-wrap gap-2">
									{Object.keys(demoFlags).map((flag) => (
										<button
											key={flag}
											onClick={() =>
												setDemoFlags((prev) => ({
													...prev,
													[flag]: !prev[flag as keyof typeof prev],
												}))
											}
											className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all flex items-center gap-1.5 ${
												demoFlags[flag as keyof typeof demoFlags]
													? "bg-brand-blue/20 border-brand-blue/40 text-brand-blue"
													: "bg-white/5 border-white/10 text-white/40 hover:bg-white/8"
											}`}
										>
											<span className="w-1.5 h-1.5 rounded-full bg-current" />
											{flag.charAt(0).toUpperCase() + flag.slice(1)}
										</button>
									))}
								</div>
							</div>
						</div>
					</div>

					{/* PREVIEW CONTAINER */}
					<div className="flex-1 flex flex-col justify-center items-center bg-slate-950/40 rounded-2xl border border-white/5 p-6 relative overflow-hidden gap-6">
						{/* Token Card Graphic */}
						<motion.div
							className="w-full max-w-[280px] aspect-[1.6/1] bg-linear-to-br from-slate-900 via-slate-800 to-brand-blue/30 border border-white/10 rounded-2xl p-5 shadow-2xl relative flex flex-col justify-between"
							whileHover={{ y: -4, rotate: 1 }}
							transition={{ type: "spring", stiffness: 300, damping: 20 }}
						>
							<div className="absolute top-0 right-0 w-32 h-32 bg-brand-cyan/10 blur-2xl rounded-full" />
							<div className="flex items-center justify-between">
								<div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-lg font-black border border-white/10 text-brand-cyan">
									{demoTicker.slice(0, 2).toUpperCase() || "T"}
								</div>
								<span className="text-[10px] uppercase font-bold tracking-widest text-white/35">
									{demoType === "soroban" ? "SOROBAN" : "CLASSIC"}
								</span>
							</div>

							<div className="space-y-1">
								<span className="text-[9px] uppercase font-bold tracking-widest text-white/40 block">
									Total Supply
								</span>
								<div className="text-xl font-black text-white tracking-tight">
									{demoSupply || "0"}{" "}
									<span className="text-xs text-brand-cyan font-bold">
										{demoTicker.toUpperCase() || "TKN"}
									</span>
								</div>
							</div>

							<div className="flex items-center justify-between border-t border-white/5 pt-3">
								<span className="text-xs font-semibold text-white/60 truncate max-w-[130px]">
									{demoName || "Unnamed"}
								</span>
								<div className="flex gap-1.5 items-center">
									{demoFlags.mintable && (
										<span
											className="w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-emerald-400/20"
											title="Mintable"
										/>
									)}
									{demoFlags.burnable && (
										<span
											className="w-2 h-2 rounded-full bg-brand-blue ring-2 ring-brand-blue/20"
											title="Burnable"
										/>
									)}
									{demoFlags.clawback && (
										<span
											className="w-2 h-2 rounded-full bg-rose-400 ring-2 ring-rose-400/20"
											title="Clawback"
										/>
									)}
								</div>
							</div>
						</motion.div>

						<Link
							to="/create"
							className="px-6 py-2.5 bg-brand-cyan text-slate-900 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-brand-cyan/90 transition-all flex items-center gap-2 shadow-lg shadow-brand-cyan/10 hover:scale-105 active:scale-95"
						>
							<Icon.ArrowRight />
							Deploy on Stellar
						</Link>
					</div>
				</section>

				{/* WHY STELLAR FEATURES */}
				<section className="flex flex-col gap-10 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
					<div className="flex items-center gap-3">
						<Icon.Star01 size="lg" className="text-brand-cyan shrink-0" />
						<h2 className="text-2xl font-black text-white">Why Stellar?</h2>
					</div>
					<div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
						{WHY_STELLAR.map(({ icon, title, description }) => (
							<div
								key={title}
								className="glass-card p-8 rounded-3xl border border-white/8 flex flex-col items-center text-center gap-4 hover:border-white/20 hover:-translate-y-1 transition-all group"
							>
								<span className="text-4xl group-hover:scale-110 transition-transform duration-300">
									{icon}
								</span>
								<h3 className="text-xl font-black text-white">{title}</h3>
								<p className="text-white/40 text-sm leading-relaxed">
									{description}
								</p>
							</div>
						))}
					</div>
				</section>

				{/* STEPS HOW IT WORKS */}
				<section className="flex flex-col gap-10 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-400">
					<div className="flex items-center gap-3">
						<Icon.Lightbulb01 size="lg" className="text-brand-cyan shrink-0" />
						<h2 className="text-2xl font-black text-white">How It Works</h2>
					</div>
					<div className="grid grid-cols-1 sm:grid-cols-3 gap-6 relative">
						{/* Connector line */}
						<div className="hidden sm:block absolute top-12 left-[calc(100%/6)] right-[calc(100%/6)] h-px bg-linear-to-r from-brand-cyan/20 via-brand-blue/20 to-brand-cyan/20 z-0" />
						{STEPS.map(({ step, title, description, icon }) => (
							<div
								key={step}
								className="glass-card p-8 rounded-3xl border border-white/8 flex flex-col items-center text-center gap-4 hover:border-brand-cyan/20 transition-colors relative z-10"
							>
								<div className="w-12 h-12 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-2xl">
									{icon}
								</div>
								<span className="text-xs font-black text-brand-cyan uppercase tracking-widest">
									Step {step}
								</span>
								<h3 className="text-xl font-black text-white">{title}</h3>
								<p className="text-white/40 text-sm leading-relaxed">
									{description}
								</p>
							</div>
						))}
					</div>
				</section>

				{/* TESTIMONIALS */}
				<section className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-500">
					<div className="flex items-center gap-3">
						<span className="text-2xl">💬</span>
						<h2 className="text-2xl font-black text-white">
							What Builders Say
						</h2>
					</div>
					<div className="relative overflow-hidden glass-card rounded-3xl border border-white/8 p-8 min-h-[160px] flex flex-col justify-between">
						{TESTIMONIALS.map((t, i) => (
							<motion.div
								key={i}
								className="absolute inset-0 p-8 flex flex-col justify-between"
								initial={{ opacity: 0, x: 40 }}
								animate={{
									opacity: i === activeTestimonial ? 1 : 0,
									x: i === activeTestimonial ? 0 : 40,
								}}
								transition={{ duration: 0.5 }}
							>
								<p className="text-lg font-semibold text-white/80 leading-relaxed italic">
									"{t.quote}"
								</p>
								<div className="flex items-center gap-3 mt-4">
									<span className="w-9 h-9 rounded-full bg-brand-cyan/20 border border-brand-cyan/30 flex items-center justify-center text-xs font-black text-brand-cyan">
										{t.avatar}
									</span>
									<div>
										<span className="text-sm font-bold text-white block">
											{t.author}
										</span>
										<span className="text-xs text-white/40">{t.role}</span>
									</div>
								</div>
							</motion.div>
						))}
						<div className="flex gap-1.5 mt-auto self-end relative z-10 pt-24">
							{TESTIMONIALS.map((_, i) => (
								<button
									key={i}
									onClick={() => setActiveTestimonial(i)}
									className={`h-1.5 rounded-full transition-all ${i === activeTestimonial ? "w-6 bg-brand-cyan" : "w-1.5 bg-white/20"}`}
								/>
							))}
						</div>
					</div>
				</section>

				{/* FINAL CTA */}
				<section className="text-center flex flex-col items-center gap-6 glass-card rounded-[2.5rem] border border-brand-cyan/10 p-12 relative overflow-hidden">
					<div className="absolute inset-0 bg-linear-to-br from-brand-cyan/5 to-brand-blue/5 pointer-events-none" />
					<span className="text-4xl">🚀</span>
					<h2 className="text-3xl font-black text-white">
						Ready to Launch Your Token?
					</h2>
					<p className="text-white/50 text-base max-w-md leading-relaxed">
						Join thousands of builders deploying tokens on Stellar. It's free,
						fast, and requires zero coding.
					</p>
					<div className="flex flex-wrap justify-center gap-4 relative z-10">
						<Link
							to={address ? "/create" : "/dashboard"}
							className="iridescent-border px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-105 active:scale-95 transition-transform shadow-xl shadow-brand-cyan/10"
						>
							{address ? "Create a Token" : "Get Started"}
						</Link>
						<Link
							to="/explorer"
							className="px-10 py-4 glass border border-white/10 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-white/10 hover:scale-105 active:scale-95 transition-all"
						>
							Explore Tokens
						</Link>
					</div>
				</section>
			</div>
		</>
	)
}

export default Home
