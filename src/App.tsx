import "src/App.css";

import { useState } from "react";
import { Footer } from "src/layout/Footer/Footer";

function App() {
	const [count, setCount] = useState(0);

	return (
		<>
			<h1 className='bg-teal-500'>Vite + React</h1>
			<div className='card'>
				<button onClick={() => setCount((count) => count + 1)}>count is {count}</button>
				<p>
					Edit <code>src/App.tsx</code> and save to test HMR
				</p>
			</div>
			<Footer />
		</>
	);
}

export default App;
