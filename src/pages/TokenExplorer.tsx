import { Button, Badge } from "@stellar/design-system"
import { motion, AnimatePresence } from "framer-motion"
import React, { useState, useEffect, useMemo } from "react"
import { Helmet } from "react-helmet"
import { type DeployedToken } from "./Dashboard"

const PRE_POPULATED_TOKENS: DeployedToken[] = [
	{
		id: "usdc",
		name: "USD Coin",
		symbol: "USDC",
		decimals: 7,
		initialSupply: "10,000,000,000",
		type: "classic",
		mintable: true,
		burnable: true,
		clawback: true,
		txHash: "a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6abcd",
		issuer: "GBBD47IF6LWK7P7C7FWNAQJ35N6JZS6B6D6664YA7BCWTI2W6DGGAJY2",
		createdAt: "2026-01-01T00:00:00Z",
	},
	{
		id: "eurc",
		name: "Euro Coin",
		symbol: "EURC",
		decimals: 7,
		initialSupply: "500,000,000",
		type: "classic",
		mintable: true,
		burnable: true,
		clawback: true,
		txHash: "f6e5d4c3b2a1f6e5d4c3b2a1f6e5d4c3b2a1f6e5d4c3b2a1f6e5d4c3b2a1fedc",
		issuer: "GRBS47IF6LWK7P7C7FWNAQJ35N6JZS6B6D6664YA7BCWTI2W6DGGAJY2",
		createdAt: "2026-02-15T12:00:00Z",
	},
	{
		id: "aqua",
		name: "Aquarius Token",
		symbol: "AQUA",
		decimals: 7,
		initialSupply: "100,000,000,000",
		type: "classic",
		mintable: false,
		burnable: true,
		clawback: false,
		txHash: "9876543210abcdef9876543210abcdef9876543210abcdef9876543210abcdef",
		issuer: "GBD365IF6LWK7P7C7FWNAQJ35N6JZS6B6D6664YA7BCWTI2W6DGGAJY2",
		createdAt: "2026-03-10T14:30:00Z",
	},
	{
		id: "yxlm",
		name: "Ultra Stellar Yield XLM",
		symbol: "yXLM",
		decimals: 7,
		initialSupply: "250,000,000",
		type: "soroban",
		mintable: true,
		burnable: true,
		clawback: false,
		contractId: "CDBA47IF6LWK7P7C7FWNAQJ35N6JZS6B6D6664YA7BCWTI2W6DGGAJY2",
		txHash: "2468135790abcdef2468135790abcdef2468135790abcdef2468135790abcdef",
		createdAt: "2026-04-05T09:15:00Z",
	},
]

function CopyButton({ text }: { text: string }) {
	const [copied, setCopied] = useState(false)
	return (
		<button
			onClick={() => {
				void navigator.clipboard.writeText(text)
				setCopied(true)
				setTimeout(() => setCopied(false), 1500)
			}}
			className="ml-1 p-1 rounded-md text-white/30 hover:text-brand-cyan hover:bg-brand-cyan/10 transition-all text-xs"
			title="Copy"
		>
			{copied ? "✓" : "⎘"}
		</button>
	)
}

function FlagBadge({
	label,
	active,
	color,
}: {
	label: string
	active: boolean
	color: string
}) {
	if (!active) return null
	return (
		<span
			className={`px-2 py-0.5 text-[9px] font-black uppercase tracking-wider rounded-full border ${color}`}
		>
			{label}
		</span>
	)
}

const TokenExplorer: React.FC = () => {
	const [searchQuery, setSearchQuery] = useState("")
	const [filterType, setFilterType] = useState<"all" | "classic" | "soroban">(
		"all",
	)
	const [sortBy, setSortBy] = useState<"name" | "supply" | "date">("date")
	const [tokens, setTokens] = useState<DeployedToken[]>([])
	const [selectedToken, setSelectedToken] = useState<DeployedToken | null>(null)

	useEffect(() => {
		const saved = localStorage.getItem("tokenstudio:tokens")
		let userTokens: DeployedToken[] = []
		if (saved) {
			try {
				userTokens = JSON.parse(saved)
			} catch (e) {
				console.error(e)
			}
		}
		setTokens([...userTokens, ...PRE_POPULATED_TOKENS])
	}, [])

	const filteredTokens = useMemo(() => {
		return tokens
			.filter((token) => {
				const q = searchQuery.toLowerCase()
				const matchesSearch =
					!q ||
					token.name.toLowerCase().includes(q) ||
					token.symbol.toLowerCase().includes(q) ||
					token.contractId?.toLowerCase().includes(q) ||
					token.issuer?.toLowerCase().includes(q)
				const matchesType = filterType === "all" || token.type === filterType
				return matchesSearch && matchesType
			})
			.sort((a, b) => {
				if (sortBy === "name") return a.name.localeCompare(b.name)
				if (sortBy === "supply")
					return (
						Number(b.initialSupply.replace(/,/g, "")) -
						Number(a.initialSupply.replace(/,/g, ""))
					)
				return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
			})
	}, [tokens, searchQuery, filterType, sortBy])

	const totalSupply = tokens.reduce(
		(acc, t) => acc + Number(t.initialSupply.replace(/,/g, "")),
		0,
	)
	const sorobanCount = tokens.filter((t) => t.type === "soroban").length
	const classicCount = tokens.filter((t) => t.type === "classic").length

	return (
		<>
			<Helmet>
				<title>Token Explorer — TokenStudio</title>
			</Helmet>
			<div className="w-full max-w-6xl mx-auto px-4 sm:px-8 py-8 flex flex-col gap-8">
				{/* Header */}
				<div>
					<span className="text-xs font-black uppercase tracking-[0.25em] text-brand-cyan">
						Discovery
					</span>
					<h1 className="text-4xl font-black text-white mt-1">
						Token Explorer
					</h1>
					<p className="text-sm text-white/50 mt-1">
						Browse and inspect standard assets and smart contract tokens
						deployed on the Stellar network.
					</p>
				</div>

				{/* Stats Bar */}
				<div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
					{[
						{ label: "Total Tokens", value: tokens.length },
						{ label: "Soroban", value: sorobanCount },
						{ label: "Classic", value: classicCount },
						{
							label: "Total Supply",
							value:
								totalSupply >= 1e9
									? `${(totalSupply / 1e9).toFixed(1)}B`
									: totalSupply >= 1e6
										? `${(totalSupply / 1e6).toFixed(0)}M`
										: totalSupply.toLocaleString(),
						},
					].map(({ label, value }) => (
						<div
							key={label}
							className="glass-card rounded-2xl border border-white/8 p-4 text-center"
						>
							<span className="text-2xl font-black text-gradient">{value}</span>
							<span className="text-[10px] uppercase tracking-widest text-white/40 block mt-0.5">
								{label}
							</span>
						</div>
					))}
				</div>

				{/* Search, Filter & Sort */}
				<div className="flex flex-col md:flex-row gap-4 bg-white/5 border border-white/8 rounded-2xl p-4">
					<div className="relative flex-1">
						<span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
							🔍
						</span>
						<input
							type="text"
							placeholder="Search by name, symbol, contract ID, or issuer..."
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-cyan/40"
						/>
					</div>
					<div className="flex gap-2 flex-wrap">
						{(["all", "soroban", "classic"] as const).map((f) => (
							<button
								key={f}
								onClick={() => setFilterType(f)}
								className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all ${filterType === f ? "bg-brand-cyan/10 border-brand-cyan/30 text-brand-cyan" : "bg-white/5 border-white/10 text-white/60 hover:bg-white/8"}`}
							>
								{f}
							</button>
						))}
						<div className="w-px bg-white/10 hidden sm:block" />
						<select
							value={sortBy}
							onChange={(e) => setSortBy(e.target.value as any)}
							className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
						>
							<option value="date">Sort: Newest</option>
							<option value="name">Sort: Name</option>
							<option value="supply">Sort: Supply</option>
						</select>
					</div>
				</div>

				{/* Results count */}
				<div className="flex items-center justify-between -mt-4">
					<span className="text-xs text-white/30 font-semibold">
						{filteredTokens.length} result
						{filteredTokens.length !== 1 ? "s" : ""}
					</span>
				</div>

				{/* Token Grid */}
				{filteredTokens.length === 0 ? (
					<div className="glass-card rounded-[2rem] border border-white/5 p-12 text-center flex flex-col items-center gap-4">
						<div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-xl text-white/40 border border-white/10">
							🔍
						</div>
						<h3 className="text-lg font-bold text-white/70">
							No Results Found
						</h3>
						<p className="text-sm text-white/40 max-w-sm">
							Try adjusting your search or filters.
						</p>
					</div>
				) : (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{filteredTokens.map((token, idx) => (
							<motion.div
								key={token.id}
								initial={{ opacity: 0, y: 16 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: idx * 0.04 }}
								className="glass-card rounded-2xl border border-white/5 p-6 hover:border-brand-cyan/20 hover:-translate-y-1 transition-all flex flex-col justify-between gap-5 group cursor-pointer"
								onClick={() => setSelectedToken(token)}
							>
								<div>
									<div className="flex items-center justify-between mb-4">
										<div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center font-black border border-white/10 text-brand-cyan text-sm group-hover:scale-105 transition-all">
											{token.symbol.slice(0, 2).toUpperCase()}
										</div>
										<Badge
											variant={
												token.type === "soroban" ? "secondary" : "tertiary"
											}
										>
											{token.type.toUpperCase()}
										</Badge>
									</div>
									<h3 className="text-lg font-black text-white group-hover:text-brand-cyan transition-colors">
										{token.name}
									</h3>
									<span className="text-xs text-white/40 block mt-1 font-mono">
										{token.symbol}
									</span>
									<div className="flex flex-wrap gap-1 mt-3">
										<FlagBadge
											label="Mintable"
											active={token.mintable}
											color="bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
										/>
										<FlagBadge
											label="Burnable"
											active={token.burnable}
											color="bg-brand-blue/10 border-brand-blue/20 text-brand-blue"
										/>
										<FlagBadge
											label="Clawback"
											active={token.clawback}
											color="bg-rose-500/10 border-rose-500/20 text-rose-400"
										/>
									</div>
								</div>

								<div className="border-t border-white/5 pt-4 flex items-center justify-between">
									<div>
										<span className="text-[9px] uppercase tracking-wider text-white/30 block">
											Supply
										</span>
										<span className="text-sm font-bold text-white">
											{token.initialSupply}
										</span>
									</div>
									<span className="text-[10px] text-white/30 uppercase tracking-wider font-semibold">
										{new Date(token.createdAt).toLocaleDateString()}
									</span>
								</div>
							</motion.div>
						))}
					</div>
				)}

				{/* Detail Modal */}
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
									<div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center font-black border border-white/10 text-brand-cyan">
										{selectedToken.symbol.slice(0, 2).toUpperCase()}
									</div>
									<div>
										<h3 className="text-xl font-black text-white">
											{selectedToken.name}
										</h3>
										<div className="flex items-center gap-2 mt-1">
											<Badge
												variant={
													selectedToken.type === "soroban"
														? "secondary"
														: "tertiary"
												}
												size="xs"
											>
												{selectedToken.type.toUpperCase()}
											</Badge>
											<span className="text-xs text-white/40">
												{selectedToken.symbol}
											</span>
										</div>
									</div>
								</div>

								<div className="space-y-5">
									{/* Configs */}
									<div>
										<span className="text-xs font-black uppercase tracking-wider text-brand-cyan block mb-2">
											Token Configuration
										</span>
										<div className="grid grid-cols-2 gap-3 bg-slate-950/40 rounded-2xl border border-white/5 p-4 text-xs">
											<div>
												<span className="text-white/40 block">Decimals</span>
												<span className="text-white/80 font-semibold">
													{selectedToken.decimals}
												</span>
											</div>
											<div>
												<span className="text-white/40 block">
													Initial Supply
												</span>
												<span className="text-white/80 font-semibold">
													{selectedToken.initialSupply}
												</span>
											</div>
											<div className="col-span-2 pt-2 border-t border-white/5 flex flex-wrap gap-1.5">
												<span className="text-white/40 mr-1">Flags:</span>
												<FlagBadge
													label="Mintable"
													active={selectedToken.mintable}
													color="bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
												/>
												<FlagBadge
													label="Burnable"
													active={selectedToken.burnable}
													color="bg-brand-blue/10 border-brand-blue/20 text-brand-blue"
												/>
												<FlagBadge
													label="Clawback"
													active={selectedToken.clawback}
													color="bg-rose-500/10 border-rose-500/20 text-rose-400"
												/>
											</div>
										</div>
									</div>

									{/* Addresses */}
									<div>
										<span className="text-xs font-black uppercase tracking-wider text-brand-cyan block mb-2">
											On-Chain Addresses
										</span>
										<div className="bg-slate-950/40 rounded-2xl border border-white/5 p-4 space-y-3 text-xs">
											{selectedToken.contractId && (
												<div>
													<span className="text-white/40 text-[9px] uppercase tracking-wider block mb-0.5">
														Contract ID (Soroban)
													</span>
													<div className="flex items-center gap-1">
														<span className="text-white/80 font-mono break-all">
															{selectedToken.contractId}
														</span>
														<CopyButton text={selectedToken.contractId} />
													</div>
												</div>
											)}
											{selectedToken.issuer && (
												<div>
													<span className="text-white/40 text-[9px] uppercase tracking-wider block mb-0.5">
														Issuer Key
													</span>
													<div className="flex items-center gap-1">
														<span className="text-white/80 font-mono break-all">
															{selectedToken.issuer}
														</span>
														<CopyButton text={selectedToken.issuer} />
													</div>
												</div>
											)}
											{selectedToken.distributor && (
												<div>
													<span className="text-white/40 text-[9px] uppercase tracking-wider block mb-0.5">
														Distributor
													</span>
													<div className="flex items-center gap-1">
														<span className="text-white/80 font-mono break-all">
															{selectedToken.distributor}
														</span>
														<CopyButton text={selectedToken.distributor} />
													</div>
												</div>
											)}
											<div>
												<span className="text-white/40 text-[9px] uppercase tracking-wider block mb-0.5">
													Deployment Tx Hash
												</span>
												<div className="flex items-center gap-1">
													<a
														href={`https://stellar.expert/explorer/testnet/tx/${selectedToken.txHash}`}
														target="_blank"
														rel="noopener noreferrer"
														className="text-brand-cyan hover:underline font-mono break-all"
													>
														{selectedToken.txHash}
													</a>
													<CopyButton text={selectedToken.txHash} />
												</div>
											</div>
										</div>
									</div>
								</div>
							</motion.div>
						</div>
					)}
				</AnimatePresence>
			</div>
		</>
	)
}

export default TokenExplorer
