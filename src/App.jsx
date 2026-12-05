import { BrowserRouter, Routes, Route, Link } from 'react-router';
import Landing from './pages/Landing';
import Allprojects from './pages/Allprojects'
import ScrollToHashElement from './components/ScrollToHash';

export default function App() {
	return (
		<BrowserRouter basename={import.meta.env.PROD ? import.meta.env.BASE_URL : '/personal-website/'}>
			<nav className="sticky top-0 z-50 bg-(--green-5) p-6 flex flex-row gap-16 border border-(--green-3) max-h-20 justify-center" id="home">
				<Link 
					className='cursor-pointer duration-300 underline decoration-[1.5px] decoration-transparent text-(--main-typo) hover:text-(--green-1) hover:decoration-(--green-1)' 
					to={"/#hero"}
					reloadDocument
				>
					Home
				</Link>
				<Link 
					className='cursor-pointer duration-300 underline decoration-[1.5px] decoration-transparent text-(--main-typo) hover:text-(--green-1) hover:decoration-(--green-1)' 
					to={"/#about"}
					reloadDocument
				>
					About
				</Link>
				<Link 
					className='cursor-pointer duration-300 underline decoration-[1.5px] decoration-transparent text-(--main-typo) hover:text-(--green-1) hover:decoration-(--green-1)' 
					to={"/#projects"}
					reloadDocument
				>
					Projects
				</Link>
				<Link 
					className='cursor-pointer duration-300 underline decoration-[1.5px] decoration-transparent text-(--main-typo) hover:text-(--green-1) hover:decoration-(--green-1)' 
					to={"/#contact"}
					reloadDocument
				>
					Contact
				</Link>
			</nav>

			<Routes>
				<Route path='/' element={<Landing />} />
				<Route path='/projects' element={<Allprojects />} />
			</Routes>
			<ScrollToHashElement />
		</BrowserRouter>
	); 
}