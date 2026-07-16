import { Routes, Route, Outlet, useLocation } from "react-router-dom"
import { AnimatePresence, motion, type MotionProps, useReducedMotion } from "framer-motion"
import ErrorBoundary from "./components/ErrorBoundary"
import Footer from "./components/Footer"
import NavBar from "./components/NavBar"
import NetworkPreconnect from "./components/NetworkPreconnect"
import TestnetBanner from "./components/TestnetBanner"
import Home from "./pages/Home"
import Dashboard from "./pages/Dashboard"
import CreateToken from "./pages/CreateToken"
import TokenExplorer from "./pages/TokenExplorer"
import NotFound from "./pages/NotFound"
import { NetworkProvider } from "./providers/NetworkProvider"
import { useLocalizeDocumentAttributes } from "./hooks/uselocalizeDocumentAttributes"

function App() {
	useLocalizeDocumentAttributes()

	return (
		<Routes>
			<Route element={<AppLayout />}>
				<Route path="/" element={<Home />} />
				<Route path="/dashboard" element={<Dashboard />} />
				<Route path="/create" element={<CreateToken />} />
				<Route path="/explorer" element={<TokenExplorer />} />
				<Route path="*" element={<NotFound />} />
			</Route>
		</Routes>
	)
}

const AppLayout = () => {
	const location = useLocation()
	const shouldReduceMotion = useReducedMotion()

	const pageTransition: MotionProps = shouldReduceMotion
		? {
				initial: false,
				animate: { opacity: 1 },
				exit: { opacity: 1 },
				transition: { duration: 0 },
			}
		: {
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				exit: { opacity: 0 },
				transition: { duration: 0.2, ease: "easeOut" },
			}

	return (
		<div className="min-h-screen flex flex-col pt-24 overflow-x-hidden w-full max-w-full bg-[var(--color-app-bg)] text-[var(--color-app-text)] transition-colors duration-300">
			<NetworkPreconnect />
			<TestnetBanner />
			<NavBar />

			<main id="main-content" className="relative z-10 flex-1" tabIndex={-1}>
				<AnimatePresence mode="wait">
					<motion.div key={location.pathname} {...pageTransition}>
						<ErrorBoundary>
							<Outlet />
						</ErrorBoundary>
					</motion.div>
				</AnimatePresence>
			</main>

			<Footer />
		</div>
	)
}

const AppWithProvider = () => (
	<NetworkProvider>
		<App />
	</NetworkProvider>
)

export default AppWithProvider
