import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Product } from './pages/Product';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/product" element={<Product />} />
          </Routes>
        </main>
        <footer className="py-6 border-t border-zinc-800 text-center">
          <p className="text-sm text-zinc-500">
            © 2026 HexConverter. Built for developers.
          </p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
