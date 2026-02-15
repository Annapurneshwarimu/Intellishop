import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import ComparisonPage from './pages/ComparisonPage'
import ComparisonResultPage from './pages/ComparisonResultPage'
import CategoriesPage from './pages/CategoriesPage'
import CategoryProductsPage from './pages/CategoryProductsPage'
import InsuranceCategories from './pages/InsuranceCategories'
import GetQuote from './pages/GetQuote'
import InsuranceComparison from './pages/InsuranceComparison'
import About from './pages/About'
import Contact from './pages/Contact'

function App() {
    return (
        <Router>
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <main className="flex-grow">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/compare" element={<ComparisonPage />} />
                        <Route path="/compare-results" element={<ComparisonResultPage />} />
                        <Route path="/categories" element={<CategoriesPage />} />
                        <Route path="/category/:slug" element={<CategoryProductsPage />} />

                        {/* Insurance Routes */}
                        <Route path="/insurance" element={<InsuranceCategories />} />
                        <Route path="/insurance/:type/quote" element={<GetQuote />} />
                        <Route path="/insurance/:type/compare" element={<InsuranceComparison />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/contact" element={<Contact />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    )
}

export default App
