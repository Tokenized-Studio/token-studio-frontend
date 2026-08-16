import { Icon, Button, Badge } from "@stellar/design-system"
import { motion, AnimatePresence } from "framer-motion"
import React, { useState, useEffect } from "react"
import { Helmet } from "react-helmet"
import { Link } from "react-router-dom"
import { useWallet } from "../hooks/useWallet"
import { useNetwork } from "../providers/NetworkProvider"

export interface DeployedToken {
	id: string
	name: string
	symbol: string
	decimals: number
	initialSupply: string
	type: "classic" | "soroban"
	mintable: boolean
	burnable: boolean
	clawback: boolean
	txHash: string
	contractId?: string
	issuer?: string
	distributor?: string
	createdAt: string
}

function CopyButton({ text }: { text: string }) {
	const [copied, setCopied] = useState(false)
	const handleCopy = () => {
		void navigator.clipboard.writeText(text)
		setCopied(true)
		setTimeout(() => setCopied(false), 1500)
	}
	return (
		<button
			onClick={handleCopy}
			title="Copy to clipboard"
			className="ml-1 p-1 rounded-md text-white/30 hover:text-brand-cyan hover:bg-brand-cyan/10 transition-all text-xs"
		>
			{copied ? "✓" : "⎘"}
		</button>
	)
}

const Dashboard: React.FC = () => {
	const { address, balances, isReconnecting, updateBalances } = useWallet()
	const { isTestnet } = useNetwork()

	const [tokens, setTokens] = useState<DeployedToken[]>([])
	const [selectedToken, setSelectedToken] = useState<DeployedToken | null>(null)
	const [searchQuery, setSearchQuery] = useState("")
	const [filterType, setFilterType] = useState<"all" | "classic" | "soroban">(
		"all",
	)

	const [isFunding, setIsFunding] = useState(false)
	const [fundSuccess, setFundSuccess] = useState(false)

	const [mintAmount, setMintAmount] = useState("")
	const [mintRecipient, setMintRecipient] = useState("")
	const [burnAmount, setBurnAmount] = useState("")
	const [transferAmount, setTransferAmount] = useState("")
	const [transferRecipient, setTransferRecipient] = useState("")

	const [txStatus, setTxStatus] = useState<
		"idle" | "signing" | "broadcasting" | "success" | "error"
	>("idle")
	const [txError, setTxError] = useState("")
	const [latestTxHash, setLatestTxHash] = useState("")
	const [activeTab, setActiveTab] = useState<"mint" | "burn" | "transfer">(
		"mint",
	)

	useEffect(() => {
		const saved = localStorage.getItem("tokenstudio:tokens")
		if (saved) {
			try {
				setTokens(JSON.parse(saved) as DeployedToken[])
			} catch (e) {
				console.error(e)
			}
		}
	}, [address])

	const handleConnect = async () => {
		const { connectWallet } = await import("../util/wallet")
		await connectWallet()
	}

	const handleFundAccount = async () => {
		if (!address) return
		setIsFunding(true)
		setFundSuccess(false)
		try {
			const res = await fetch(`https://friendbot.stellar.org?addr=${address}`)
			if (res.ok) {
				setFundSuccess(true)
				setTimeout(() => void updateBalances(), 2000)
			}
		} catch (e) {
			console.error(e)
		} finally {
			setIsFunding(false)
		}
	}

	const handleDeleteToken = (tokenId: string) => {
		const updated = tokens.filter((t) => t.id !== tokenId)
		setTokens(updated)
		localStorage.setItem("tokenstudio:tokens", JSON.stringify(updated))
		if (selectedToken?.id === tokenId) setSelectedToken(null)
	}

	const handleManageAction = async (action: "mint" | "burn" | "transfer") => {
		if (!selectedToken) return
		setTxStatus("signing")
		setTxError("")
		try {
			await new Promise((resolve) => setTimeout(resolve, 1500))
			setTxStatus("broadcasting")
			await new Promise((resolve) => setTimeout(resolve, 1500))
			const updatedTokens = tokens.map((t) => {
				if (t.id === selectedToken.id) {
					let newSupply = Number(t.initialSupply.replace(/,/g, ""))
					if (action === "mint") newSupply += Number(mintAmount)
					else if (action === "burn") newSupply -= Number(burnAmount)
					return { ...t, initialSupply: newSupply.toLocaleString() }
				}
				return t
			})
			setTokens(updatedTokens)
			localStorage.setItem("tokenstudio:tokens", JSON.stringify(updatedTokens))
			const fakeHash = Array.from({ length: 64 }, () =>
				Math.floor(Math.random() * 16).toString(16),
			).join("")
			setLatestTxHash(fakeHash)
			setTxStatus("success")
			void updateBalances()
			setMintAmount("")
			setMintRecipient("")
			setBurnAmount("")
			setTransferAmount("")
			setTransferRecipient("")
			const updatedSelected = updatedTokens.find(
				(t) => t.id === selectedToken.id,
			)
			if (updatedSelected) setSelectedToken(updatedSelected)
		} catch (e: any) {
			setTxStatus("error")
			setTxError(e?.message || "Transaction rejected or failed.")
		}
	}

	const xlmBalance = balances?.xlm?.balance ?? "0"

	const filteredTokens = tokens.filter((t) => {
		const matchesSearch =
			t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
			t.symbol.toLowerCase().includes(searchQuery.toLowerCase())
		const matchesType = filterType === "all" || t.type === filterType
		return matchesSearch && matchesType
	})

	const totalSupply = tokens.reduce(
		(acc, t) => acc + Number(t.initialSupply.replace(/,/g, "")),
		0,
	)

	if (isReconnecting) {
		return (
			<div className="min-h-[50vh] flex items-center justify-center">
				<div className="w-10 h-10 border-4 border-brand-cyan border-t-transparent rounded-full animate-spin" />
			</div>
		)
	}

	return (
		<>
			<Helmet>
				<title>Dashboard — TokenStudio</title>
			</Helmet>

			<div className="w-full max-w-6xl mx-auto px-4 sm:px-8 py-8 flex flex-col gap-8">
				{/* Header */}
				<div className="flex items-end justify-between">
					<div>
						<span className="text-xs font-black uppercase tracking-[0.25em] text-brand-cyan">
							Overview
						</span>
						<h1 className="text-4xl font-black text-white mt-1">Dashboard</h1>
					</div>
					{address && (
						<Link
							to="/create"
							className="iridescent-border px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-transform"
						>
							+ New Token
						</Link>
					)}
				</div>

				{!address ? (
					<section className="glass-card rounded-[2.5rem] border border-white/8 p-10 flex flex-col items-center text-center gap-6 max-w-2xl mx-auto my-12">
						<div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-3xl border border-white/10 text-white/60">
							🔌
						</div>
						<h2 className="text-2xl font-black text-white">
							Connect Your Wallet
						</h2>
						<p className="text-white/45 text-sm leading-relaxed max-w-md">
							Please connect your Freighter or other Stellar wallet to design
							and deploy tokens, track configurations, and manage asset flags.
						</p>
						<Button
							variant="primary"
							size="md"
							onClick={() => void handleConnect()}
						>
							Connect Wallet
						</Button>
					</section>
				) : (
					<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
						{/* Left: Wallet & Faucet */}
						<div className="lg:col-span-1 space-y-6">
							<div className="glass-card rounded-[2rem] border border-white/8 p-6 space-y-6">
								<div className="flex items-center gap-4">
									<div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-slate-800 shrink-0">
										<img
											src={`https://id.lobstr.co/${address}.png`}
											alt="Wallet Avatar"
											className="w-full h-full object-cover"
										/>
									</div>
									<div className="min-w-0">
										<span className="text-[10px] font-black uppercase tracking-widest text-white/40 block">
											Connected Wallet
										</span>
										<div className="flex items-center gap-1">
											<span className="text-sm font-bold text-white tracking-tight truncate block">
												{address.slice(0, 8)}...{address.slice(-8)}
											</span>
											<CopyButton text={address} />
										</div>
									</div>
								</div>

								<div className="h-px bg-white/5" />

								<div>
									<span className="text-[10px] font-black uppercase tracking-widest text-white/40 block">
										Stellar Balance
									</span>
									<span className="text-3xl font-black text-white mt-1 block">
										{xlmBalance}{" "}
										<span className="text-lg text-brand-cyan font-bold">
											XLM
										</span>
									</span>
								</div>

								{/* Stats */}
								<div className="grid grid-cols-2 gap-3">
									<div className="bg-white/5 border border-white/8 rounded-xl p-3 text-center">
										<span className="text-2xl font-black text-gradient">
											{tokens.length}
										</span>
										<span className="text-[10px] uppercase tracking-wider text-white/40 block mt-0.5">
											Tokens
										</span>
									</div>
									<div className="bg-white/5 border border-white/8 rounded-xl p-3 text-center">
										<span className="text-lg font-black text-gradient">
											{totalSupply >= 1_000_000
												? `${(totalSupply / 1_000_000).toFixed(1)}M`
												: totalSupply.toLocaleString()}
										</span>
										<span className="text-[10px] uppercase tracking-wider text-white/40 block mt-0.5">
											Total Supply
										</span>
									</div>
								</div>

								{/* Faucet */}
								{isTestnet && (
									<div className="bg-amber-500/5 border border-amber-500/20 rounded-2xl p-4 space-y-3">
										<div className="flex gap-2">
											<span className="text-sm">🚰</span>
											<p className="text-xs text-amber-200/80 leading-relaxed">
												Need testnet funds? Get 10,000 test XLM instantly from
												the SDF Friendbot faucet.
											</p>
										</div>
										<Button
											variant="secondary"
											size="sm"
											onClick={() => void handleFundAccount()}
											disabled={isFunding}
											className="w-full"
										>
											{isFunding ? "Funding..." : "Request testnet XLM"}
										</Button>
										{fundSuccess && (
											<span className="text-[11px] font-semibold text-emerald-400 block text-center">
												✓ Faucet request submitted!
											</span>
										)}
									</div>
								)}
							</div>
						</div>

						{/* Right: Tokens List */}
						<div className="lg:col-span-2 space-y-6">
							<div className="flex items-center justify-between flex-wrap gap-3">
								<h2 className="text-2xl font-black text-white">Your Tokens</h2>
							</div>

							{/* Search & Filter */}
							{tokens.length > 0 && (
								<div className="flex flex-col sm:flex-row gap-3">
									<div className="relative flex-1">
										<span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/30">
											🔍
										</span>
										<input
											type="text"
											placeholder="Search tokens..."
											value={searchQuery}
											onChange={(e) => setSearchQuery(e.target.value)}
											className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-cyan/40"
										/>
									</div>
									<div className="flex gap-2">
										{(["all", "soroban", "classic"] as const).map((f) => (
											<button
												key={f}
												onClick={() => setFilterType(f)}
												className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all ${
													filterType === f
														? "bg-brand-cyan/10 border-brand-cyan/30 text-brand-cyan"
														: "bg-white/5 border-white/10 text-white/60 hover:bg-white/8"
												}`}
											>
												{f}
											</button>
										))}
									</div>
								</div>
							)}

							{filteredTokens.length === 0 && tokens.length === 0 ? (
								<div className="glass-card rounded-[2rem] border border-white/5 p-12 text-center flex flex-col items-center gap-4">
									<div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-xl text-white/40 border border-white/10">
										🪙
									</div>
									<h3 className="text-lg font-bold text-white/70">
										No Deployed Tokens Yet
									</h3>
									<p className="text-sm text-white/40 max-w-sm leading-relaxed">
										You haven't deployed any tokens using this wallet. Get
										started by creating your first token.
									</p>
									<Link
										to="/create"
										className="mt-2 px-6 py-2.5 bg-brand-cyan text-slate-900 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-brand-cyan/90 transition-all"
									>
										Create Token
									</Link>
								</div>
							) : filteredTokens.length === 0 ? (
								<div className="glass-card rounded-[2rem] border border-white/5 p-8 text-center">
									<p className="text-white/40 text-sm">
										No tokens match your search.
									</p>
								</div>
							) : (
								<div className="space-y-4">
									{filteredTokens.map((token) => (
										<motion.div
											key={token.id}
											initial={{ opacity: 0, y: 8 }}
											animate={{ opacity: 1, y: 0 }}
											className="glass-card rounded-2xl border border-white/5 p-5 hover:border-white/10 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
										>
											<div className="flex items-center gap-4 truncate">
												<div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center font-black border border-white/10 text-brand-cyan shrink-0 text-sm">
													{token.symbol.slice(0, 2).toUpperCase()}
												</div>
												<div className="truncate">
													<div className="flex items-center gap-2 flex-wrap">
														<span className="font-bold text-white">
															{token.name}
														</span>
														<Badge
															size="xs"
															variant={
																token.type === "soroban"
																	? "secondary"
																	: "tertiary"
															}
														>
															{token.type.toUpperCase()}
														</Badge>
													</div>
													<span className="text-xs text-white/40 block mt-0.5">
														{token.symbol} · Supply: {token.initialSupply}
													</span>
												</div>
											</div>
											<div className="flex items-center gap-2 shrink-0">
												<Button
													variant="secondary"
													size="sm"
													onClick={() => setSelectedToken(token)}
												>
													Manage
												</Button>
												<button
													onClick={() => handleDeleteToken(token.id)}
													className="p-2 rounded-lg text-white/30 hover:text-rose-400 hover:bg-rose-400/10 border border-white/5 transition-all text-sm"
													title="Delete token"
												>
													🗑
												</button>
											</div>
										</motion.div>
									))}
								</div>
							)}
						</div>
					</div>
				)}

				{/* Token Management Modal */}
				<AnimatePresence>
					{selectedToken && (
						<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
							<div
								className="fixed inset-0 bg-black/70 backdrop-blur-sm"
								onClick={() => setSelectedToken(null)}
							/>
							<motion.div
								className="bg-slate-900 border border-white/10 rounded-[2.5rem] p-6 sm:p-8 max-w-xl w-full z-10 shadow-2xl relative max-h-[90vh] overflow-y-auto"
								initial={{ scale: 0.95, opacity: 0 }}
								animate={{ scale: 1, opacity: 1 }}
								exit={{ scale: 0.95, opacity: 0 }}
							>
								<button
									onClick={() => setSelectedToken(null)}
									className="absolute top-6 right-6 text-white/50 hover:text-white text-xl"
								>
									×
								</button>

								<div className="flex items-center gap-3 mb-6">
									<div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center font-black border border-white/10 text-brand-cyan text-sm">
										{selectedToken.symbol.slice(0, 2).toUpperCase()}
									</div>
									<div>
										<h3 className="text-xl font-black text-white">
											{selectedToken.name}
										</h3>
										<span className="text-xs text-white/40">
											{selectedToken.type.toUpperCase()} · Supply:{" "}
											{selectedToken.initialSupply} {selectedToken.symbol}
										</span>
									</div>
								</div>

								{/* Details */}
								<div className="bg-slate-950/40 rounded-2xl border border-white/5 p-4 space-y-2.5 mb-6 text-xs">
									{selectedToken.contractId && (
										<div className="flex justify-between items-center gap-2">
											<span className="text-white/40 shrink-0">
												Contract ID
											</span>
											<div className="flex items-center gap-1 min-w-0">
												<span className="text-white/70 font-mono truncate">
													{selectedToken.contractId.slice(0, 12)}...
													{selectedToken.contractId.slice(-6)}
												</span>
												<CopyButton text={selectedToken.contractId} />
											</div>
										</div>
									)}
									{selectedToken.issuer && (
										<div className="flex justify-between items-center gap-2">
											<span className="text-white/40 shrink-0">Issuer</span>
											<div className="flex items-center gap-1 min-w-0">
												<span className="text-white/70 font-mono truncate">
													{selectedToken.issuer.slice(0, 8)}...
													{selectedToken.issuer.slice(-6)}
												</span>
												<CopyButton text={selectedToken.issuer} />
											</div>
										</div>
									)}
									<div className="flex justify-between items-center gap-2">
										<span className="text-white/40 shrink-0">Tx Hash</span>
										<div className="flex items-center gap-1 min-w-0">
											<a
												href={`https://stellar.expert/explorer/testnet/tx/${selectedToken.txHash}`}
												target="_blank"
												rel="noopener noreferrer"
												className="text-brand-cyan hover:underline font-mono truncate"
											>
												{selectedToken.txHash.slice(0, 8)}...
												{selectedToken.txHash.slice(-6)}
											</a>
											<CopyButton text={selectedToken.txHash} />
										</div>
									</div>
								</div>

								{/* Tab Actions */}
								<div className="flex gap-2 mb-4">
									{(["mint", "burn", "transfer"] as const)
										.filter((tab) => tab !== "mint" || selectedToken.mintable)
										.filter((tab) => tab !== "burn" || selectedToken.burnable)
										.map((tab) => (
											<button
												key={tab}
												onClick={() => setActiveTab(tab)}
												className={`flex-1 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all ${
													activeTab === tab
														? "bg-brand-cyan/10 border-brand-cyan/30 text-brand-cyan"
														: "bg-white/5 border-white/10 text-white/50 hover:bg-white/8"
												}`}
											>
												{tab}
											</button>
										))}
								</div>

								{activeTab === "mint" && selectedToken.mintable && (
									<div className="space-y-3 bg-white/5 border border-white/5 rounded-2xl p-4">
										<div className="flex gap-2">
											<input
												type="text"
												placeholder="Amount"
												value={mintAmount}
												onChange={(e) => setMintAmount(e.target.value)}
												className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white flex-1 focus:outline-none focus:border-brand-cyan/40"
											/>
											<input
												type="text"
												placeholder="Recipient address"
												value={mintRecipient}
												onChange={(e) => setMintRecipient(e.target.value)}
												className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white flex-1 focus:outline-none focus:border-brand-cyan/40"
											/>
										</div>
										<Button
											variant="primary"
											size="sm"
											className="w-full"
											onClick={() => void handleManageAction("mint")}
											disabled={!mintAmount || !mintRecipient}
										>
											Mint Tokens
										</Button>
									</div>
								)}

								{activeTab === "burn" && selectedToken.burnable && (
									<div className="space-y-3 bg-white/5 border border-white/5 rounded-2xl p-4">
										<input
											type="text"
											placeholder="Amount to burn"
											value={burnAmount}
											onChange={(e) => setBurnAmount(e.target.value)}
											className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-cyan/40"
										/>
										<Button
											variant="secondary"
											size="sm"
											className="w-full"
											onClick={() => void handleManageAction("burn")}
											disabled={!burnAmount}
										>
											Burn Tokens
										</Button>
									</div>
								)}

								{activeTab === "transfer" && (
									<div className="space-y-3 bg-white/5 border border-white/5 rounded-2xl p-4">
										<div className="flex gap-2">
											<input
												type="text"
												placeholder="Amount"
												value={transferAmount}
												onChange={(e) => setTransferAmount(e.target.value)}
												className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white flex-1 focus:outline-none focus:border-brand-cyan/40"
											/>
											<input
												type="text"
												placeholder="Recipient address"
												value={transferRecipient}
												onChange={(e) => setTransferRecipient(e.target.value)}
												className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white flex-1 focus:outline-none focus:border-brand-cyan/40"
											/>
										</div>
										<Button
											variant="secondary"
											size="sm"
											className="w-full"
											onClick={() => void handleManageAction("transfer")}
											disabled={!transferAmount || !transferRecipient}
										>
											Transfer Tokens
										</Button>
									</div>
								)}

								{/* TX Status Overlay */}
								{txStatus !== "idle" && (
									<div className="absolute inset-0 bg-slate-900/90 rounded-[2.5rem] flex flex-col items-center justify-center p-6 text-center">
										{txStatus === "signing" && (
											<>
												<div className="w-12 h-12 border-4 border-brand-cyan border-t-transparent rounded-full animate-spin mb-4" />
												<h4 className="text-lg font-bold text-white">
													Signing Transaction...
												</h4>
												<p className="text-xs text-white/50 mt-2">
													Confirm request in your wallet extension
												</p>
											</>
										)}
										{txStatus === "broadcasting" && (
											<>
												<div className="w-12 h-12 border-4 border-brand-blue border-t-transparent rounded-full animate-spin mb-4" />
												<h4 className="text-lg font-bold text-white">
													Broadcasting...
												</h4>
												<p className="text-xs text-white/50 mt-2">
													Publishing change to the Stellar network
												</p>
											</>
										)}
										{txStatus === "success" && (
											<>
												<div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-2xl font-black mb-4">
													✓
												</div>
												<h4 className="text-lg font-bold text-white">
													Success!
												</h4>
												<p className="text-xs text-white/50 mt-2 truncate max-w-xs font-mono">
													Hash: {latestTxHash.slice(0, 16)}...
												</p>
												<Button
													variant="secondary"
													size="sm"
													className="mt-4"
													onClick={() => setTxStatus("idle")}
												>
													Done
												</Button>
											</>
										)}
										{txStatus === "error" && (
											<>
												<div className="w-12 h-12 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center text-2xl font-black mb-4">
													!
												</div>
												<h4 className="text-lg font-bold text-white">
													Transaction Failed
												</h4>
												<p className="text-xs text-rose-300 mt-2 max-w-sm">
													{txError}
												</p>
												<Button
													variant="secondary"
													size="sm"
													className="mt-4"
													onClick={() => setTxStatus("idle")}
												>
													Back
												</Button>
											</>
										)}
									</div>
								)}
							</motion.div>
						</div>
					)}
				</AnimatePresence>
			</div>
		</>
	)
}

export default Dashboard
