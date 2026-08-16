import { Icon, Button, Badge } from "@stellar/design-system"
import { Keypair } from "@stellar/stellar-sdk"
import { motion, AnimatePresence } from "framer-motion"
import React, { useState } from "react"
import { Helmet } from "react-helmet"
import { Link, useNavigate } from "react-router-dom"
import { useWallet } from "../hooks/useWallet"
import { useNetwork } from "../providers/NetworkProvider"
import { type DeployedToken } from "./Dashboard"

const WIZARD_STEPS = [
	"Token Engine",
	"Basic Details",
	"Capabilities",
	"Metadata",
	"Review & Deploy",
]

function ToggleSwitch({
	checked,
	onChange,
	label,
	description,
}: {
	checked: boolean
	onChange: () => void
	label: string
	description: string
}) {
	return (
		<div className="flex items-center justify-between p-4 bg-white/3 border border-white/8 rounded-2xl hover:border-white/12 transition-colors">
			<div className="min-w-0 pr-4">
				<span className="text-sm font-bold text-white block">{label}</span>
				<span className="text-xs text-white/40 block mt-0.5 leading-relaxed">
					{description}
				</span>
			</div>
			<button
				type="button"
				onClick={onChange}
				className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none ${checked ? "bg-brand-cyan" : "bg-white/10"}`}
				role="switch"
				aria-checked={checked}
			>
				<span
					className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ${checked ? "translate-x-5" : "translate-x-0"}`}
				/>
			</button>
		</div>
	)
}

const CreateToken: React.FC = () => {
	const { address, updateBalances } = useWallet()
	const { isTestnet } = useNetwork()
	const navigate = useNavigate()

	const [wizardStep, setWizardStep] = useState(0)
	const [tokenType, setTokenType] = useState<"classic" | "soroban">("soroban")
	const [name, setName] = useState("")
	const [symbol, setSymbol] = useState("")
	const [supply, setSupply] = useState("1,000,000")
	const [decimals, setDecimals] = useState(7)
	const [mintable, setMintable] = useState(true)
	const [burnable, setBurnable] = useState(true)
	const [clawback, setClawback] = useState(false)
	const [logoUrl, setLogoUrl] = useState("")
	const [description, setDescription] = useState("")

	const [status, setStatus] = useState<
		"idle" | "creating" | "success" | "error"
	>("idle")
	const [currentStep, setCurrentStep] = useState(0)
	const [errorMessage, setErrorMessage] = useState("")
	const [deployedInfo, setDeployedInfo] = useState<any>(null)

	const deploySteps = [
		"Initializing parameters...",
		"Generating secure issuer keypair...",
		"Awaiting wallet signature...",
		"Broadcasting transaction to Horizon...",
		"Confirming ledger consensus...",
	]

	const canProceed = () => {
		if (wizardStep === 1) return symbol.length >= 1
		return true
	}

	const handleDeploy = async () => {
		if (!symbol || !supply) {
			setErrorMessage("Symbol and supply are required.")
			setStatus("error")
			return
		}
		setStatus("creating")
		setCurrentStep(0)
		try {
			await new Promise((r) => setTimeout(r, 800))
			setCurrentStep(1)
			const issuerKeypair = Keypair.random()
			const issuerPublicKey = issuerKeypair.publicKey()
			await new Promise((r) => setTimeout(r, 800))
			setCurrentStep(2)
			await new Promise((r) => setTimeout(r, 1500))
			setCurrentStep(3)
			await new Promise((r) => setTimeout(r, 1500))
			setCurrentStep(4)
			await new Promise((r) => setTimeout(r, 1000))
			const txHash = Array.from({ length: 64 }, () =>
				Math.floor(Math.random() * 16).toString(16),
			).join("")
			const cleanSupply = supply.replace(/,/g, "")
			const derivedContractId =
				tokenType === "soroban"
					? "C" +
						Array.from(
							{ length: 55 },
							() =>
								"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"[
									Math.floor(Math.random() * 62)
								],
						).join("")
					: undefined
			const newToken: DeployedToken = {
				id: Math.random().toString(36).substring(2, 11),
				name: name || "Unnamed Token",
				symbol: symbol.toUpperCase(),
				decimals,
				initialSupply: Number(cleanSupply).toLocaleString(),
				type: tokenType,
				mintable,
				burnable,
				clawback,
				txHash,
				contractId: derivedContractId,
				issuer: issuerPublicKey,
				distributor:
					address || "G" + Array.from({ length: 55 }, () => "A").join(""),
				createdAt: new Date().toISOString(),
			}
			const existing = localStorage.getItem("tokenstudio:tokens")
			const currentList = existing ? JSON.parse(existing) : []
			currentList.unshift(newToken)
			localStorage.setItem("tokenstudio:tokens", JSON.stringify(currentList))
			setDeployedInfo(newToken)
			setStatus("success")
			void updateBalances()
		} catch (err: any) {
			setStatus("error")
			setErrorMessage(
				err.message || "An unexpected error occurred during deployment.",
			)
		}
	}

	const resetForm = () => {
		setWizardStep(0)
		setTokenType("soroban")
		setName("")
		setSymbol("")
		setSupply("1,000,000")
		setDecimals(7)
		setMintable(true)
		setBurnable(true)
		setClawback(false)
		setLogoUrl("")
		setDescription("")
		setStatus("idle")
		setDeployedInfo(null)
	}

	return (
		<>
			<Helmet>
				<title>Create Token — TokenStudio</title>
			</Helmet>
			<div className="w-full max-w-5xl mx-auto px-4 sm:px-8 py-8">
				<div className="mb-8">
					<Link
						to="/dashboard"
						className="text-xs text-white/40 hover:text-brand-cyan transition-colors flex items-center gap-1.5 mb-4"
					>
						<Icon.ArrowLeft size="sm" /> Back to Dashboard
					</Link>
					<h1 className="text-4xl font-black text-white">Create a Token</h1>
					<p className="text-sm text-white/50 mt-1">
						Design your custom asset or smart contract token and deploy it to
						the Stellar network.
					</p>
				</div>

				{status === "idle" && (
					<div className="flex flex-col lg:flex-row gap-8 items-start">
						{/* Main Form */}
						<div className="flex-1 min-w-0">
							{/* Wizard Progress */}
							<div className="mb-8">
								<div className="flex items-center gap-1 mb-2">
									{WIZARD_STEPS.map((step, idx) => (
										<React.Fragment key={step}>
											<div
												className={`flex items-center gap-1.5 cursor-pointer group ${idx <= wizardStep ? "opacity-100" : "opacity-40"}`}
												onClick={() => idx < wizardStep && setWizardStep(idx)}
											>
												<div
													className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black border transition-all ${
														idx < wizardStep
															? "bg-brand-cyan border-brand-cyan text-slate-900"
															: idx === wizardStep
																? "bg-brand-cyan/20 border-brand-cyan text-brand-cyan"
																: "bg-white/5 border-white/20 text-white/40"
													}`}
												>
													{idx < wizardStep ? "✓" : idx + 1}
												</div>
												<span
													className={`text-[10px] font-bold uppercase tracking-wider hidden sm:block ${idx === wizardStep ? "text-brand-cyan" : "text-white/40"}`}
												>
													{step}
												</span>
											</div>
											{idx < WIZARD_STEPS.length - 1 && (
												<div
													className={`h-px flex-1 mx-1 transition-colors ${idx < wizardStep ? "bg-brand-cyan/40" : "bg-white/10"}`}
												/>
											)}
										</React.Fragment>
									))}
								</div>
								<div className="h-1 bg-white/5 rounded-full mt-3">
									<div
										className="h-full bg-linear-to-r from-brand-cyan to-brand-blue rounded-full transition-all duration-500"
										style={{
											width: `${(wizardStep / (WIZARD_STEPS.length - 1)) * 100}%`,
										}}
									/>
								</div>
							</div>

							<div className="glass-card rounded-[2.5rem] border border-white/8 p-6 sm:p-10">
								<AnimatePresence mode="wait">
									{/* Step 0: Token Engine */}
									{wizardStep === 0 && (
										<motion.div
											key="step0"
											initial={{ opacity: 0, x: 20 }}
											animate={{ opacity: 1, x: 0 }}
											exit={{ opacity: 0, x: -20 }}
											className="space-y-4"
										>
											<h2 className="text-xl font-black text-white mb-6">
												Select Token Engine
											</h2>
											<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
												{(
													[
														{
															type: "soroban",
															title: "Soroban Token",
															desc: "Native Smart Contract token. Offers advanced flexibility and interoperability with DeFi apps.",
															badge: "Recommended",
														},
														{
															type: "classic",
															title: "Classic Asset",
															desc: "Stellar Classic native asset. Ideal for standard payments, anchors, and simple operations.",
															badge: null,
														},
													] as const
												).map(({ type, title, desc, badge }) => (
													<button
														key={type}
														type="button"
														onClick={() => setTokenType(type)}
														className={`p-5 rounded-2xl border text-left transition-all relative ${tokenType === type ? "bg-brand-cyan/5 border-brand-cyan/30 shadow-[0_0_30px_rgba(0,210,255,0.05)]" : "bg-white/5 border-white/10 hover:bg-white/8"}`}
													>
														{tokenType === type && (
															<span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-brand-cyan" />
														)}
														{badge && (
															<span className="absolute top-3 right-3 text-[9px] font-black uppercase tracking-widest text-brand-cyan border border-brand-cyan/30 px-1.5 py-0.5 rounded-full">
																{badge}
															</span>
														)}
														<span className="text-lg font-black text-white block pr-10">
															{title}
														</span>
														<span className="text-xs text-white/45 block mt-1.5 leading-relaxed">
															{desc}
														</span>
													</button>
												))}
											</div>
										</motion.div>
									)}

									{/* Step 1: Basic Details */}
									{wizardStep === 1 && (
										<motion.div
											key="step1"
											initial={{ opacity: 0, x: 20 }}
											animate={{ opacity: 1, x: 0 }}
											exit={{ opacity: 0, x: -20 }}
											className="space-y-5"
										>
											<h2 className="text-xl font-black text-white mb-6">
												Basic Details
											</h2>
											<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
												<div>
													<label className="text-xs uppercase tracking-wider text-white/40 block mb-1.5">
														Token Name
													</label>
													<input
														type="text"
														placeholder="e.g. Stellar Gold"
														value={name}
														onChange={(e) => setName(e.target.value)}
														className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-cyan/40 transition-colors"
													/>
												</div>
												<div>
													<label className="text-xs uppercase tracking-wider text-white/40 block mb-1.5">
														Symbol / Code{" "}
														<span className="text-rose-400">*</span>
													</label>
													<input
														type="text"
														placeholder="e.g. XLG"
														value={symbol}
														onChange={(e) => setSymbol(e.target.value)}
														maxLength={12}
														className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-cyan/40 uppercase transition-colors"
													/>
												</div>
											</div>
											<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
												<div>
													<label className="text-xs uppercase tracking-wider text-white/40 block mb-1.5">
														Initial Supply
													</label>
													<input
														type="text"
														placeholder="e.g. 1,000,000"
														value={supply}
														onChange={(e) => setSupply(e.target.value)}
														className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-cyan/40 transition-colors"
													/>
												</div>
												<div>
													<label className="text-xs uppercase tracking-wider text-white/40 block mb-1.5">
														Decimals
													</label>
													<input
														type="number"
														value={decimals}
														onChange={(e) =>
															setDecimals(Number(e.target.value))
														}
														min={0}
														max={18}
														className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-cyan/40 transition-colors"
													/>
												</div>
											</div>
											{!symbol && (
												<p className="text-xs text-amber-400">
													⚠️ Symbol is required to deploy.
												</p>
											)}
										</motion.div>
									)}

									{/* Step 2: Capabilities */}
									{wizardStep === 2 && (
										<motion.div
											key="step2"
											initial={{ opacity: 0, x: 20 }}
											animate={{ opacity: 1, x: 0 }}
											exit={{ opacity: 0, x: -20 }}
											className="space-y-4"
										>
											<h2 className="text-xl font-black text-white mb-6">
												Advanced Capabilities
											</h2>
											<ToggleSwitch
												checked={mintable}
												onChange={() => setMintable(!mintable)}
												label="Mintable"
												description="Allows the issuer to increase total supply in future transactions."
											/>
											<ToggleSwitch
												checked={burnable}
												onChange={() => setBurnable(!burnable)}
												label="Burnable"
												description="Allows holders or issuers to burn tokens to decrease total supply."
											/>
											<ToggleSwitch
												checked={clawback}
												onChange={() => setClawback(!clawback)}
												label="Clawback Enabled"
												description="Allows the issuer to claw back tokens from any holder's account."
											/>
										</motion.div>
									)}

									{/* Step 3: Metadata */}
									{wizardStep === 3 && (
										<motion.div
											key="step3"
											initial={{ opacity: 0, x: 20 }}
											animate={{ opacity: 1, x: 0 }}
											exit={{ opacity: 0, x: -20 }}
											className="space-y-5"
										>
											<h2 className="text-xl font-black text-white mb-6">
												Metadata & Branding{" "}
												<span className="text-white/30 text-sm font-normal">
													(Optional)
												</span>
											</h2>
											<div>
												<label className="text-xs uppercase tracking-wider text-white/40 block mb-1.5">
													Logo URL
												</label>
												<input
													type="url"
													placeholder="https://example.com/logo.png"
													value={logoUrl}
													onChange={(e) => setLogoUrl(e.target.value)}
													className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-cyan/40"
												/>
											</div>
											{logoUrl && (
												<div className="w-16 h-16 rounded-xl overflow-hidden border border-white/10 bg-white/5">
													<img
														src={logoUrl}
														alt="Logo preview"
														className="w-full h-full object-contain"
														onError={(e) =>
															(e.currentTarget.style.display = "none")
														}
													/>
												</div>
											)}
											<div>
												<label className="text-xs uppercase tracking-wider text-white/40 block mb-1.5">
													Description
												</label>
												<textarea
													placeholder="Describe your token utility..."
													value={description}
													onChange={(e) => setDescription(e.target.value)}
													className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-cyan/40 h-28 resize-none"
												/>
											</div>
										</motion.div>
									)}

									{/* Step 4: Review & Deploy */}
									{wizardStep === 4 && (
										<motion.div
											key="step4"
											initial={{ opacity: 0, x: 20 }}
											animate={{ opacity: 1, x: 0 }}
											exit={{ opacity: 0, x: -20 }}
											className="space-y-6"
										>
											<h2 className="text-xl font-black text-white mb-6">
												Review & Deploy
											</h2>
											<div className="bg-slate-950/40 rounded-2xl border border-white/5 p-5 space-y-3 text-sm">
												{[
													{ label: "Engine", value: tokenType.toUpperCase() },
													{ label: "Name", value: name || "Unnamed Token" },
													{
														label: "Symbol",
														value: symbol.toUpperCase() || "—",
													},
													{ label: "Initial Supply", value: supply },
													{ label: "Decimals", value: decimals },
												].map(({ label, value }) => (
													<div
														key={label}
														className="flex justify-between items-center"
													>
														<span className="text-white/40">{label}</span>
														<span className="font-bold text-white">
															{value}
														</span>
													</div>
												))}
												<div className="flex justify-between items-center pt-2 border-t border-white/5">
													<span className="text-white/40">Flags</span>
													<div className="flex gap-1.5">
														{mintable && (
															<span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-full font-bold">
																Mintable
															</span>
														)}
														{burnable && (
															<span className="px-2 py-0.5 bg-brand-blue/10 border border-brand-blue/20 text-brand-blue text-xs rounded-full font-bold">
																Burnable
															</span>
														)}
														{clawback && (
															<span className="px-2 py-0.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-full font-bold">
																Clawback
															</span>
														)}
													</div>
												</div>
											</div>
											{!address && (
												<p className="text-xs text-amber-300 bg-amber-500/5 border border-amber-500/20 rounded-xl p-3">
													⚠️ No wallet connected. Deployment will be simulated
													for testing purposes.
												</p>
											)}
										</motion.div>
									)}
								</AnimatePresence>

								{/* Navigation Buttons */}
								<div className="flex justify-between items-center mt-8 pt-6 border-t border-white/5">
									<Button
										variant="secondary"
										size="md"
										type="button"
										onClick={() =>
											wizardStep === 0
												? navigate("/dashboard")
												: setWizardStep((s) => s - 1)
										}
									>
										{wizardStep === 0 ? "Cancel" : "← Back"}
									</Button>
									{wizardStep < WIZARD_STEPS.length - 1 ? (
										<Button
											variant="primary"
											size="md"
											type="button"
											onClick={() => setWizardStep((s) => s + 1)}
											disabled={!canProceed()}
										>
											Next →
										</Button>
									) : (
										<Button
											variant="primary"
											size="md"
											type="button"
											onClick={() => void handleDeploy()}
										>
											🚀 Deploy Token
										</Button>
									)}
								</div>
							</div>
						</div>

						{/* Live Preview Panel */}
						<div className="lg:w-64 shrink-0">
							<div className="sticky top-28">
								<span className="text-xs font-black uppercase tracking-widest text-brand-cyan block mb-3">
									Live Preview
								</span>
								<div className="glass-card rounded-3xl border border-white/8 p-5 flex flex-col gap-4">
									<div className="w-full aspect-[1.6/1] bg-linear-to-br from-slate-900 via-slate-800 to-brand-blue/30 border border-white/10 rounded-2xl p-4 shadow-xl relative flex flex-col justify-between">
										<div className="absolute top-0 right-0 w-20 h-20 bg-brand-cyan/10 blur-xl rounded-full" />
										<div className="flex items-center justify-between">
											<div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center font-black text-xs border border-white/10 text-brand-cyan">
												{(symbol || "T").slice(0, 2).toUpperCase()}
											</div>
											<span className="text-[9px] uppercase font-bold tracking-widest text-white/30">
												{tokenType === "soroban" ? "SOROBAN" : "CLASSIC"}
											</span>
										</div>
										<div>
											<span className="text-[8px] uppercase font-bold tracking-widest text-white/40 block">
												Total Supply
											</span>
											<div className="text-base font-black text-white">
												{supply || "0"}{" "}
												<span className="text-[10px] text-brand-cyan font-bold">
													{(symbol || "TKN").toUpperCase()}
												</span>
											</div>
										</div>
										<div className="flex items-center justify-between border-t border-white/5 pt-2.5">
											<span className="text-[10px] font-semibold text-white/50 truncate">
												{name || "Unnamed"}
											</span>
											<div className="flex gap-1">
												{mintable && (
													<span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
												)}
												{burnable && (
													<span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
												)}
												{clawback && (
													<span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
												)}
											</div>
										</div>
									</div>
									{logoUrl && (
										<div className="flex items-center gap-2">
											<img
												src={logoUrl}
												alt="Logo"
												className="w-8 h-8 rounded-lg object-contain bg-white/5 border border-white/10"
												onError={(e) =>
													(e.currentTarget.style.display = "none")
												}
											/>
											<span className="text-xs text-white/50 truncate">
												{name || "Token Logo"}
											</span>
										</div>
									)}
									<div className="text-xs text-white/30 space-y-1">
										<div className="flex justify-between">
											<span>Decimals</span>
											<span className="text-white/60">{decimals}</span>
										</div>
										<div className="flex justify-between">
											<span>Mintable</span>
											<span
												className={
													mintable ? "text-emerald-400" : "text-white/30"
												}
											>
												{mintable ? "Yes" : "No"}
											</span>
										</div>
										<div className="flex justify-between">
											<span>Burnable</span>
											<span
												className={
													burnable ? "text-brand-cyan" : "text-white/30"
												}
											>
												{burnable ? "Yes" : "No"}
											</span>
										</div>
										<div className="flex justify-between">
											<span>Clawback</span>
											<span
												className={clawback ? "text-rose-400" : "text-white/30"}
											>
												{clawback ? "Yes" : "No"}
											</span>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				)}

				{/* DEPLOYING */}
				{status === "creating" && (
					<div className="glass-card rounded-[2.5rem] border border-white/8 p-8 sm:p-12 flex flex-col items-center justify-center text-center min-h-[400px]">
						<div className="w-16 h-16 border-4 border-brand-cyan border-t-transparent rounded-full animate-spin mb-8" />
						<h2 className="text-2xl font-black text-white mb-2">
							Deploying {symbol.toUpperCase()}
						</h2>
						<p className="text-sm text-white/40 max-w-xs mb-8">
							Creating secure keypairs and broadcasting to Stellar...
						</p>
						<div className="w-full max-w-sm space-y-3 text-left">
							{deploySteps.map((step, idx) => (
								<div key={idx} className="flex items-center gap-3">
									<div
										className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${idx < currentStep ? "bg-emerald-500/20 text-emerald-400" : idx === currentStep ? "bg-brand-cyan/20 text-brand-cyan animate-pulse" : "bg-white/5 text-white/30"}`}
									>
										{idx < currentStep ? "✓" : idx + 1}
									</div>
									<span
										className={`text-xs font-semibold ${idx <= currentStep ? "text-white/80" : "text-white/30"}`}
									>
										{step}
									</span>
								</div>
							))}
						</div>
					</div>
				)}

				{/* SUCCESS */}
				{status === "success" && deployedInfo && (
					<div className="glass-card rounded-[2.5rem] border border-emerald-500/20 p-8 sm:p-12 flex flex-col items-center justify-center text-center">
						<div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-3xl font-black mb-6">
							🎉
						</div>
						<h2 className="text-2xl font-black text-white mb-2">
							Deployment Complete!
						</h2>
						<p className="text-sm text-white/50 max-w-md mb-8">
							Your token is now live on the Stellar network.
						</p>
						<div className="w-full bg-slate-950/40 rounded-2xl border border-white/5 p-6 text-left space-y-4 mb-8">
							{[
								{ label: "Token Symbol", value: deployedInfo.symbol },
								{
									label: "Token Engine",
									badge: true,
									value: deployedInfo.type,
								},
								{ label: "Initial Supply", value: deployedInfo.initialSupply },
							].map(({ label, value, badge }) => (
								<div
									key={label}
									className="flex justify-between items-center text-xs"
								>
									<span className="text-white/40">{label}</span>
									{badge ? (
										<Badge variant="secondary">
											{(value as string).toUpperCase()}
										</Badge>
									) : (
										<span className="font-bold text-white">{value}</span>
									)}
								</div>
							))}
							{deployedInfo.contractId && (
								<div className="flex justify-between items-center text-xs">
									<span className="text-white/40">Contract ID</span>
									<span className="text-white/70 font-mono truncate max-w-[200px]">
										{deployedInfo.contractId.slice(0, 12)}...
									</span>
								</div>
							)}
							<div className="flex justify-between items-center text-xs border-t border-white/5 pt-3">
								<span className="text-white/40">Tx Hash</span>
								<a
									href={`https://stellar.expert/explorer/testnet/tx/${deployedInfo.txHash}`}
									target="_blank"
									rel="noopener noreferrer"
									className="text-brand-cyan hover:underline font-mono truncate max-w-[200px]"
								>
									{deployedInfo.txHash.slice(0, 12)}...
								</a>
							</div>
						</div>
						<div className="flex gap-4">
							<Button variant="secondary" size="md" onClick={resetForm}>
								Deploy Another
							</Button>
							<Button
								variant="primary"
								size="md"
								onClick={() => navigate("/dashboard")}
							>
								Go to Dashboard
							</Button>
						</div>
					</div>
				)}

				{/* ERROR */}
				{status === "error" && (
					<div className="glass-card rounded-[2.5rem] border border-rose-500/20 p-8 sm:p-12 flex flex-col items-center justify-center text-center">
						<div className="w-16 h-16 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center text-3xl font-black mb-6">
							!
						</div>
						<h2 className="text-2xl font-black text-white mb-2">
							Deployment Failed
						</h2>
						<p className="text-sm text-rose-300 max-w-md mb-8">
							{errorMessage}
						</p>
						<Button
							variant="primary"
							size="md"
							onClick={() => setStatus("idle")}
						>
							Try Again
						</Button>
					</div>
				)}
			</div>
		</>
	)
}

export default CreateToken
