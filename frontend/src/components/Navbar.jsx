import { Link, useLocation } from 'react-router-dom';

export function Navbar() {
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path;
  
  const linkClass = (path) => 
    `text-sm font-medium transition-colors hover:text-white ${
      isActive(path) ? 'text-white' : 'text-zinc-400'
    }`;

  return (
    <nav className="border-b border-zinc-800 bg-zinc-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-xl font-bold text-white">
              HexConverter
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <Link to="/" className={linkClass('/')}>Home</Link>
              <Link to="/about" className={linkClass('/about')}>About</Link>
              <Link to="/product" className={linkClass('/product')}>Product</Link>
            </div>
          </div>
          <div className="md:hidden">
            <Link to="/product" className="text-sm font-medium text-zinc-400 hover:text-white">
              Product
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
