import React, { useState, useEffect } from "react"
import { Helmet } from "react-helmet"
import { useWallet } from "../hooks/useWallet"
import { useNetwork } from "../providers/NetworkProvider"
import { motion, AnimatePresence } from "framer-motion"
import { Icon, Button, Badge } from "@stellar/design-system"
import { Link } from "react-router-dom"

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

const Dashboard: React.FC = () => {
	const { address, balances, isReconnecting, updateBalances } = useWallet()
	const { isTestnet, network } = useNetwork()
	
	const [tokens, setTokens] = useState<DeployedToken[]>([])
	const [selectedToken, setSelectedToken] = useState<DeployedToken | null>(null)
	
	const [isFunding, setIsFunding] = useState(false)
	const [fundSuccess, setFundSuccess] = useState(false)
	
	// Management panel state
	const [mintAmount, setMintAmount] = useState("")
	const [mintRecipient, setMintRecipient] = useState("")
	const [burnAmount, setBurnAmount] = useState("")
	const [transferAmount, setTransferAmount] = useState("")
	const [transferRecipient, setTransferRecipient] = useState("")
	
	const [txStatus, setTxStatus] = useState<"idle" | "signing" | "broadcasting" | "success" | "error">("idle")
	const [txError, setTxError] = useState("")
	const [latestTxHash, setLatestTxHash] = useState("")

	useEffect(() => {
		// Load tokens from localStorage
		const saved = localStorage.getItem("tokenstudio:tokens")
		if (saved) {
			try {
				const parsed = JSON.parse(saved) as DeployedToken[]
				// Filter tokens by creator address (or display all if Creator matches address)
				setTokens(parsed)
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
			// Call Friendbot faucet
			const res = await fetch(`https://friendbot.stellar.org?addr=${address}`)
			if (res.ok) {
				setFundSuccess(true)
				setTimeout(() => void updateBalances(), 2000)
			} else {
				console.error("Friendbot failed")
			}
		} catch (e) {
			console.error(e)
		} finally {
			setIsFunding(false)
		}
	}

	const handleManageAction = async (action: "mint" | "burn" | "transfer") => {
		if (!selectedToken) return
		setTxStatus("signing")
		setTxError("")
		
		try {
			// Simulate transaction flow for demonstration
			await new Promise((resolve) => setTimeout(resolve, 1500))
			setTxStatus("broadcasting")
			await new Promise((resolve) => setTimeout(resolve, 1500))
			
			// Simulate updating supply in state
			const updatedTokens = tokens.map((t) => {
				if (t.id === selectedToken.id) {
					let newSupply = Number(t.initialSupply.replace(/,/g, ""))
					if (action === "mint") {
						newSupply += Number(mintAmount)
					} else if (action === "burn") {
						newSupply -= Number(burnAmount)
					} else if (action === "transfer") {
						// supply stays same, just transferred
					}
					return {
						...t,
						initialSupply: newSupply.toLocaleString(),
					}
				}
				return t
			})
			
			setTokens(updatedTokens)
			localStorage.setItem("tokenstudio:tokens", JSON.stringify(updatedTokens))
			
			const fakeHash = Array.from({ length: 64 }, () =>
				Math.floor(Math.random() * 16).toString(16)
			).join("")
			
			setLatestTxHash(fakeHash)
			setTxStatus("success")
			void updateBalances()
			
			// Reset inputs
			setMintAmount("")
			setMintRecipient("")
			setBurnAmount("")
			setTransferAmount("")
			setTransferRecipient("")
			
			// Reload selected token details
			const updatedSelected = updatedTokens.find(t => t.id === selectedToken.id)
			if (updatedSelected) {
				setSelectedToken(updatedSelected)
			}
		} catch (e: any) {
			setTxStatus("error")
			setTxError(e?.message || "Transaction rejected or failed.")
		}
	}

	const xlmBalance = balances?.xlm?.balance ?? "0"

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
				{/* Top Header */}
				<div>
					<span className="text-xs font-black uppercase tracking-[0.25em] text-brand-cyan">
						Overview
					</span>
					<h1 className="text-4xl font-black text-white mt-1">Dashboard</h1>
				</div>

				{!address ? (
					// Connected state placeholder
					<section className="glass-card rounded-[2.5rem] border border-white/8 p-10 flex flex-col items-center text-center gap-6 max-w-2xl mx-auto my-12">
						<div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-3xl border border-white/10 text-white/60">
							🔌
						</div>
						<h2 className="text-2xl font-black text-white">Connect Your Wallet</h2>
						<p className="text-white/45 text-sm leading-relaxed max-w-md">
							Please connect your Freighter or other Stellar wallet to design and deploy tokens, track configurations, and manage asset flags.
						</p>
						<Button variant="primary" size="md" onClick={() => void handleConnect()}>
							Connect Wallet
						</Button>
					</section>
				) : (
					<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
						{/* Left: Wallet detail & Faucet */}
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
									<div className="truncate">
										<span className="text-[10px] font-black uppercase tracking-widest text-white/40 block">
											Connected Wallet
										</span>
										<span className="text-sm font-bold text-white tracking-tight truncate block">
											{address.slice(0, 8)}...{address.slice(-8)}
										</span>
									</div>
								</div>

								<div className="h-px bg-white/5" />

								<div>
									<span className="text-[10px] font-black uppercase tracking-widest text-white/40 block">
										Stellar Account Balance
									</span>
									<span className="text-3xl font-black text-white mt-1 block">
										{xlmBalance} <span className="text-lg text-brand-cyan font-bold">XLM</span>
									</span>
								</div>

								{/* Faucet for Testnet */}
								{isTestnet && (
									<div className="bg-amber-500/5 border border-amber-500/20 rounded-2xl p-4 space-y-3">
										<div className="flex gap-2">
											<span className="text-sm">🚰</span>
											<p className="text-xs text-amber-200/80 leading-relaxed">
												Need testnet funds? Get 10,000 test XLM instantly from the SDF Friendbot faucet.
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

						{/* Right: Deployed tokens list */}
						<div className="lg:col-span-2 space-y-6">
							<div className="flex items-center justify-between">
								<h2 className="text-2xl font-black text-white">Your Tokens</h2>
								<Link
									to="/create"
									className="px-4 py-2 bg-brand-cyan text-slate-900 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-brand-cyan/90 transition-all flex items-center gap-1.5 shadow-lg shadow-brand-cyan/10"
								>
									<Icon.Plus />
									Create New
								</Link>
							</div>

							{tokens.length === 0 ? (
								<div className="glass-card rounded-[2rem] border border-white/5 p-12 text-center flex flex-col items-center gap-4">
									<div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-xl text-white/40 border border-white/10">
										🪙
									</div>
									<h3 className="text-lg font-bold text-white/70">No Deployed Tokens Yet</h3>
									<p className="text-sm text-white/40 max-w-sm leading-relaxed">
										You haven't deployed any tokens using this wallet. Get started by designing your first token using the button above.
									</p>
								</div>
							) : (
								<div className="space-y-4">
									{tokens.map((token) => (
										<div 
											key={token.id}
											className="glass-card rounded-2xl border border-white/5 p-5 hover:border-white/10 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
										>
											<div className="flex items-center gap-4 truncate">
												<div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center font-black border border-white/10 text-brand-cyan shrink-0 text-sm">
													{token.symbol.slice(0, 2).toUpperCase()}
												</div>
												<div className="truncate">
													<div className="flex items-center gap-2">
														<span className="font-bold text-white">{token.name}</span>
														<Badge size="xs" variant={token.type === "soroban" ? "secondary" : "tertiary"}>
															{token.type.toUpperCase()}
														</Badge>
													</div>
													<span className="text-xs text-white/40 block mt-0.5">
														Symbol: {token.symbol} • Supply: {token.initialSupply}
													</span>
												</div>
											</div>
											<div className="flex items-center gap-2">
												<Button 
													variant="secondary" 
													size="sm"
													onClick={() => setSelectedToken(token)}
												>
													Manage
												</Button>
											</div>
										</div>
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
								{/* Close button */}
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
											Type: {selectedToken.type.toUpperCase()} • Supply: {selectedToken.initialSupply} {selectedToken.symbol}
										</span>
									</div>
								</div>

								{/* Details Table */}
								<div className="bg-slate-950/40 rounded-2xl border border-white/5 p-4 space-y-2 mb-6">
									{selectedToken.contractId && (
										<div className="flex justify-between items-center text-xs">
											<span className="text-white/40">Contract ID</span>
											<span className="text-white/70 font-mono select-all truncate max-w-[200px]" title={selectedToken.contractId}>
												{selectedToken.contractId}
											</span>
										</div>
									)}
									{selectedToken.issuer && (
										<div className="flex justify-between items-center text-xs">
											<span className="text-white/40">Issuer</span>
											<span className="text-white/70 font-mono select-all truncate max-w-[200px]" title={selectedToken.issuer}>
												{selectedToken.issuer}
											</span>
										</div>
									)}
									<div className="flex justify-between items-center text-xs">
										<span className="text-white/40">Tx Hash</span>
										<a 
											href={`https://stellar.expert/explorer/testnet/tx/${selectedToken.txHash}`}
											target="_blank"
											rel="noopener noreferrer"
											className="text-brand-cyan hover:underline font-mono truncate max-w-[200px]"
										>
											{selectedToken.txHash.slice(0, 8)}...{selectedToken.txHash.slice(-8)}
										</a>
									</div>
								</div>

								{/* Operations */}
								<div className="space-y-6">
									{/* Mint action */}
									{selectedToken.mintable && (
										<div className="space-y-2 bg-white/5 border border-white/5 rounded-2xl p-4">
											<span className="text-xs font-black uppercase tracking-wider text-brand-cyan block">
												Mint Tokens
											</span>
											<div className="flex gap-2 mt-2">
												<input 
													type="text"
													placeholder="Amount"
													value={mintAmount}
													onChange={(e) => setMintAmount(e.target.value)}
													className="bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white flex-1 focus:outline-none"
												/>
												<input 
													type="text"
													placeholder="Recipient address"
													value={mintRecipient}
													onChange={(e) => setMintRecipient(e.target.value)}
													className="bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white flex-1 focus:outline-none"
												/>
												<Button 
													variant="primary" 
													size="sm"
													onClick={() => void handleManageAction("mint")}
													disabled={!mintAmount || !mintRecipient}
												>
													Mint
												</Button>
											</div>
										</div>
									)}

									{/* Burn action */}
									{selectedToken.burnable && (
										<div className="space-y-2 bg-white/5 border border-white/5 rounded-2xl p-4">
											<span className="text-xs font-black uppercase tracking-wider text-brand-cyan block">
												Burn Tokens
											</span>
											<div className="flex gap-2 mt-2">
												<input 
													type="text"
													placeholder="Amount to burn"
													value={burnAmount}
													onChange={(e) => setBurnAmount(e.target.value)}
													className="bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white flex-1 focus:outline-none"
												/>
												<Button 
													variant="secondary" 
													size="sm"
													onClick={() => void handleManageAction("burn")}
													disabled={!burnAmount}
												>
													Burn
												</Button>
											</div>
										</div>
									)}

									{/* Transfer action */}
									<div className="space-y-2 bg-white/5 border border-white/5 rounded-2xl p-4">
										<span className="text-xs font-black uppercase tracking-wider text-brand-cyan block">
											Transfer Tokens
										</span>
										<div className="flex gap-2 mt-2">
											<input 
												type="text"
												placeholder="Amount"
												value={transferAmount}
												onChange={(e) => setTransferAmount(e.target.value)}
												className="bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white flex-1 focus:outline-none"
											/>
											<input 
												type="text"
												placeholder="Recipient address"
												value={transferRecipient}
												onChange={(e) => setTransferRecipient(e.target.value)}
												className="bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white flex-1 focus:outline-none"
											/>
											<Button 
												variant="secondary" 
												size="sm"
												onClick={() => void handleManageAction("transfer")}
												disabled={!transferAmount || !transferRecipient}
											>
												Transfer
											</Button>
										</div>
									</div>
								</div>

								{/* Transaction Loading Overlay / Status */}
								{txStatus !== "idle" && (
									<div className="absolute inset-0 bg-slate-900/90 rounded-[2.5rem] flex flex-col items-center justify-center p-6 text-center">
										{txStatus === "signing" && (
											<>
												<div className="w-12 h-12 border-4 border-brand-cyan border-t-transparent rounded-full animate-spin mb-4" />
												<h4 className="text-lg font-bold text-white">Signing Transaction...</h4>
												<p className="text-xs text-white/50 mt-2">Confirm request in your wallet extension</p>
											</>
										)}
										{txStatus === "broadcasting" && (
											<>
												<div className="w-12 h-12 border-4 border-brand-blue border-t-transparent rounded-full animate-spin mb-4" />
												<h4 className="text-lg font-bold text-white">Broadcasting...</h4>
												<p className="text-xs text-white/50 mt-2">Publishing change to the Stellar network</p>
											</>
										)}
										{txStatus === "success" && (
											<>
												<div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-2xl font-black mb-4">
													✓
												</div>
												<h4 className="text-lg font-bold text-white">Success!</h4>
												<p className="text-xs text-white/50 mt-2 truncate max-w-xs font-mono">Hash: {latestTxHash}</p>
												<Button variant="secondary" size="sm" className="mt-4" onClick={() => setTxStatus("idle")}>
													Done
												</Button>
											</>
										)}
										{txStatus === "error" && (
											<>
												<div className="w-12 h-12 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center text-2xl font-black mb-4">
													!
												</div>
												<h4 className="text-lg font-bold text-white">Transaction Failed</h4>
												<p className="text-xs text-rose-300 mt-2 max-w-sm">{txError}</p>
												<Button variant="secondary" size="sm" className="mt-4" onClick={() => setTxStatus("idle")}>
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
