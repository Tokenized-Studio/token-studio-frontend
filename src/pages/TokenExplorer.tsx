import React, { useState, useEffect } from "react"
import { Helmet } from "react-helmet"
import { motion } from "framer-motion"
import { Icon, Button, Badge } from "@stellar/design-system"
import { DeployedToken } from "./Dashboard"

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
		createdAt: "2026-01-01T00:00:00Z"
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
		createdAt: "2026-02-15T12:00:00Z"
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
		createdAt: "2026-03-10T14:30:00Z"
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
		createdAt: "2026-04-05T09:15:00Z"
	}
]

const TokenExplorer: React.FC = () => {
	const [searchQuery, setSearchQuery] = useState("")
	const [filterType, setFilterType] = useState<"all" | "classic" | "soroban">("all")
	const [tokens, setTokens] = useState<DeployedToken[]>([])
	const [selectedToken, setSelectedToken] = useState<DeployedToken | null>(null)

	useEffect(() => {
		// Load from localStorage
		const saved = localStorage.getItem("tokenstudio:tokens")
		let userTokens: DeployedToken[] = []
		if (saved) {
			try {
				userTokens = JSON.parse(saved)
			} catch (e) {
				console.error(e)
			}
		}
		// Combine pre-populated tokens and user created tokens
		setTokens([...userTokens, ...PRE_POPULATED_TOKENS])
	}, [])

	const filteredTokens = tokens.filter((token) => {
		const matchesSearch = 
			token.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
			token.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
			(token.contractId && token.contractId.toLowerCase().includes(searchQuery.toLowerCase())) ||
			(token.issuer && token.issuer.toLowerCase().includes(searchQuery.toLowerCase()))

		const matchesType = filterType === "all" || token.type === filterType

		return matchesSearch && matchesType
	})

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
					<h1 className="text-4xl font-black text-white mt-1">Token Explorer</h1>
					<p className="text-sm text-white/50 mt-1">
						Browse and inspect standard assets and smart contract tokens deployed on the Stellar network.
					</p>
				</div>

				{/* Search & Filter Bar */}
				<div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white/5 border border-white/8 rounded-2xl p-4">
					<div className="relative w-full md:max-w-md">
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

					<div className="flex gap-2 w-full md:w-auto justify-end">
						<button
							onClick={() => setFilterType("all")}
							className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all ${
								filterType === "all"
									? "bg-brand-cyan/10 border-brand-cyan/30 text-brand-cyan"
									: "bg-white/5 border-white/10 text-white/60 hover:bg-white/8"
							}`}
						>
							All
						</button>
						<button
							onClick={() => setFilterType("soroban")}
							className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all ${
								filterType === "soroban"
									? "bg-brand-cyan/10 border-brand-cyan/30 text-brand-cyan"
									: "bg-white/5 border-white/10 text-white/60 hover:bg-white/8"
							}`}
						>
							Soroban
						</button>
						<button
							onClick={() => setFilterType("classic")}
							className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all ${
								filterType === "classic"
									? "bg-brand-cyan/10 border-brand-cyan/30 text-brand-cyan"
									: "bg-white/5 border-white/10 text-white/60 hover:bg-white/8"
							}`}
						>
							Classic
						</button>
					</div>
				</div>

				{/* Deployed Tokens Grid */}
				{filteredTokens.length === 0 ? (
					<div className="glass-card rounded-[2rem] border border-white/5 p-12 text-center flex flex-col items-center gap-4">
						<div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-xl text-white/40 border border-white/10">
							🔍
						</div>
						<h3 className="text-lg font-bold text-white/70">No Results Found</h3>
						<p className="text-sm text-white/40 max-w-sm leading-relaxed">
							We couldn't find any tokens matching your search query or selected filters. Try refining your parameters.
						</p>
					</div>
				) : (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{filteredTokens.map((token) => (
							<div
								key={token.id}
								className="glass-card rounded-2xl border border-white/5 p-6 hover:border-brand-cyan/20 hover:-translate-y-1 transition-all flex flex-col justify-between gap-5 group"
							>
								<div>
									<div className="flex items-center justify-between mb-4">
										<div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center font-black border border-white/10 text-brand-cyan text-sm group-hover:scale-105 transition-all">
											{token.symbol.slice(0, 2).toUpperCase()}
										</div>
										<Badge variant={token.type === "soroban" ? "secondary" : "tertiary"}>
											{token.type.toUpperCase()}
										</Badge>
									</div>

									<h3 className="text-lg font-black text-white group-hover:text-brand-cyan transition-colors">
										{token.name}
									</h3>
									<span className="text-xs text-white/40 block mt-1 font-mono">
										Symbol: {token.symbol}
									</span>
									<p className="text-xs text-white/50 mt-3 leading-relaxed truncate-3-lines">
										Initial Supply: {token.initialSupply} {token.symbol} <br />
										Decimals: {token.decimals}
									</p>
								</div>

								<div className="border-t border-white/5 pt-4 flex items-center justify-between">
									<span className="text-[10px] text-white/30 uppercase tracking-wider font-semibold">
										{new Date(token.createdAt).toLocaleDateString()}
									</span>
									<Button variant="secondary" size="xs" onClick={() => setSelectedToken(token)}>
										View Details
									</Button>
								</div>
							</div>
						))}
					</div>
				)}

				{/* Detailed Inspector Modal */}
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
									<h3 className="text-xl font-black text-white">{selectedToken.name}</h3>
									<span className="text-xs text-white/40">
										Engine: {selectedToken.type.toUpperCase()}
									</span>
								</div>
							</div>

							<div className="space-y-4">
								<div>
									<span className="text-xs font-black uppercase tracking-wider text-brand-cyan block">
										Token Configurations
									</span>
									<div className="grid grid-cols-2 gap-4 mt-2 bg-slate-950/40 rounded-2xl border border-white/5 p-4 text-xs">
										<div>
											<span className="text-white/40 block">Decimals</span>
											<span className="text-white/80 font-semibold">{selectedToken.decimals}</span>
										</div>
										<div>
											<span className="text-white/40 block">Initial Supply</span>
											<span className="text-white/80 font-semibold">{selectedToken.initialSupply}</span>
										</div>
										<div className="col-span-2 mt-2 pt-2 border-t border-white/5 flex items-center gap-3">
											<span className="text-white/40 block">Flags:</span>
											<div className="flex gap-2">
												{selectedToken.mintable && <Badge variant="secondary" size="xs">MINTABLE</Badge>}
												{selectedToken.burnable && <Badge variant="secondary" size="xs">BURNABLE</Badge>}
												{selectedToken.clawback && <Badge variant="secondary" size="xs">CLAWBACK</Badge>}
											</div>
										</div>
									</div>
								</div>

								<div>
									<span className="text-xs font-black uppercase tracking-wider text-brand-cyan block">
										On-Chain Addresses
									</span>
									<div className="bg-slate-950/40 rounded-2xl border border-white/5 p-4 space-y-3 text-xs font-mono mt-2">
										{selectedToken.contractId && (
											<div>
												<span className="text-white/40 block text-[9px] uppercase tracking-wider font-sans mb-0.5">Contract ID (Soroban)</span>
												<span className="text-white/80 select-all block break-all">{selectedToken.contractId}</span>
											</div>
										)}
										{selectedToken.issuer && (
											<div>
												<span className="text-white/40 block text-[9px] uppercase tracking-wider font-sans mb-0.5">Issuer Key (Classic)</span>
												<span className="text-white/80 select-all block break-all">{selectedToken.issuer}</span>
											</div>
										)}
										{selectedToken.distributor && (
											<div>
												<span className="text-white/40 block text-[9px] uppercase tracking-wider font-sans mb-0.5">Distributor / Creator Address</span>
												<span className="text-white/80 select-all block break-all">{selectedToken.distributor}</span>
											</div>
										)}
										<div>
											<span className="text-white/40 block text-[9px] uppercase tracking-wider font-sans mb-0.5">Deployment Tx Hash</span>
											<a 
												href={`https://stellar.expert/explorer/testnet/tx/${selectedToken.txHash}`}
												target="_blank"
												rel="noopener noreferrer"
												className="text-brand-cyan hover:underline block break-all"
											>
												{selectedToken.txHash}
											</a>
										</div>
									</div>
								</div>
							</div>
						</motion.div>
					</div>
				)}
			</div>
		</>
	)
}

export default TokenExplorer
