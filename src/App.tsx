import "src/App.css";

import { Footer } from "src/layout/Footer/Footer";
import { Header } from "src/layout/HeaderNav/Header";
import { HeroSection } from "src/components/home/HeroSection/HeroSection";

function App() {
	return (
		<>
			<Header />
			<HeroSection />
			<Footer />
		</>
	);
}

export default App;
