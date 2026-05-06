import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { NAV_LINKS } from "../../data/data.js";
import { clearToken, getAccessToken } from "../../utils/auth.js";
import { useCart } from "../../context/CartContext.jsx";
import api from "../../api.js";


function IconSearch({ className }) {
  return (
    <svg className={className} style={{ width: 16, height: 16 }}
      fill="none" stroke="currentColor" strokeWidth={2}
      strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}

function IconCart({ className }) {
  return (
    <svg className={className} style={{ width: 18, height: 18 }}
      fill="none" stroke="currentColor" strokeWidth={2}
      strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function IconUser({ className }) {
  return (
    <svg className={className} style={{ width: 18, height: 18 }}
      fill="none" stroke="currentColor" strokeWidth={2}
      strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function IconClose({ className }) {
  return (
    <svg className={className} style={{ width: 20, height: 20 }}
      fill="none" stroke="currentColor" strokeWidth={2.5}
      strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

function IconHamburger({ open }) {
  return (
    <svg style={{ width: 22, height: 22 }}
      fill="none" stroke="currentColor" strokeWidth={2.5}
      strokeLinecap="round" viewBox="0 0 24 24">
      {open ? (
        <>
          <path d="M18 6 6 18" />
          <path d="M6 6l12 12" />
        </>
      ) : (
        <>
          <path d="M3 6h18" />
          <path d="M3 12h18" />
          <path d="M3 18h18" />
        </>
      )}
    </svg>
  );
}

function MobileSidebar({ open, onClose, cartCount, onSearch, searchQuery, setSearchQuery }) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  const isAuthenticated = !!getAccessToken();
  const handleLogout = () => {
    clearToken();
    window.location.href = "/login"; // Redirect to home or login page after logout
  }

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 md:hidden ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
      />
      <div
        className={`fixed top-0 left-0 h-full w-72 z-50 bg-green-900 flex flex-col transition-transform duration-300 ease-in-out md:hidden ${open ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="flex items-center justify-between px-5 h-16 border-b border-white/10 shrink-0">
          <a href="/" onClick={onClose}
            className="font-display text-xl font-semibold text-white tracking-tight">
            Naija<span className="text-amber-400">Exports</span>
          </a>
          <button onClick={onClose} aria-label="Close menu" className="text-white/70 hover:text-white transition-colors p-1">
            <IconClose />
          </button>
        </div>

        <form onSubmit={onSearch} className="px-5 pt-5 pb-4 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5">
            <button type="submit" className="shrink-0">
              <IconSearch className="text-white/50" />
            </button>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-white text-sm placeholder-white/40 outline-none flex-1"
              placeholder="Search products..."
            />
          </div>
        </form>

        <nav className="flex-1 overflow-y-auto px-3 pt-4">
          <p className="text-[10px] font-semibold text-white/35 uppercase tracking-widest px-3 mb-2">Navigation</p>
          {NAV_LINKS.map(({ label, href }, i) => (
            <a key={label} href={href} onClick={onClose}
              className="flex items-center justify-between px-3 py-3 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-colors text-sm font-medium group"
              style={{ animationDelay: `${i * 50}ms` }}>
              <span>{label}</span>
              <svg style={{ width: 14, height: 14 }}
                className="text-white/30 group-hover:text-white/60 transition-colors"
                fill="none" stroke="currentColor" strokeWidth={2.5}
                strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </a>
          ))}
          <div className="border-t border-white/10 my-4" />
          <p className="text-[10px] font-semibold text-white/35 uppercase tracking-widest px-3 mb-2">Account</p>
          {isAuthenticated ? (
            [
              { label: 'Logout', href: '/login', onClick: handleLogout },
              { label: 'Cart', href: '/cart' },
              { label: "My Account", href: "/account" },
              { label: "My Orders", href: "/orders" },
              { label: "Track Order", href: "/track" },
            ].map(({ label, href, onClick }) => (
              <a
                key={label}
                href={href}
                onClick={(e) => {
                  if (onClick) onClick(e);
                  onClose();
                }}
                className="flex items-center justify-between px-3 py-3 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-colors text-sm font-medium group"
              >
                <span>{label}</span>
                <svg
                  style={{ width: 14, height: 14 }}
                  className="text-white/30 group-hover:text-white/60 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </a>
            ))
          ) : (
            [
              { label: "Login", href: "/login" },
              { label: "Register", href: "/signup" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={onClose}
                className="flex items-center justify-between px-3 py-3 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-colors text-sm font-medium group"
              >
                <span>{label}</span>
                <svg
                  style={{ width: 14, height: 14 }}
                  className="text-white/30 group-hover:text-white/60 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </a>
            ))
          )}
        </nav>

        <div className="px-5 py-5 border-t border-white/10 shrink-0 space-y-2">
          <a href="/shop" onClick={onClose}
            className="block text-center bg-amber-500 hover:bg-amber-400 text-amber-950 font-semibold text-sm rounded-xl py-3 transition-colors">
            Shop Now
          </a>
          <a href="/export" onClick={onClose}
            className="block text-center border border-white/25 hover:border-white/50 text-white text-sm font-medium rounded-xl py-3 transition-colors">
            Export Enquiries
          </a>
        </div>
      </div>
    </>
  );
}

export default function Navbar() {
  const isAuthenticated = !!getAccessToken();
  const { cartCount } = useCart();
  const [error, setError] = useState(null)
  const handleLogout = () => {
    clearToken();
    window.location.href = "/login";
  }

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log(searchQuery.trim())
      navigate(`/search/product/${searchQuery.trim()}`);
      setSearchQuery("");
      setSidebarOpen(false);
    }
    try {
      const response = await api.get(`/api/search/product/?search=${searchQuery.trim()}`)
      console.log(response.data)
    } catch (err) {
      setError(err)
      console.log(err)
    }


  };


  function IconHeart({ className }) {
    return (
      <svg className={className} style={{ width: 18, height: 18 }}
        fill="none" stroke="currentColor" strokeWidth={2}
        strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    );
  }

  return (
    <>
      <nav className="sticky top-0 z-50 bg-green-900 shadow-lg">
        <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
          <a href="/" className="font-display text-xl font-semibold text-white tracking-tight shrink-0">
            Naija<span className="text-amber-400">Exports</span>
          </a>

          <div className="hidden md:flex items-center gap-7 flex-1 justify-center">
            {NAV_LINKS.map(({ label, href }) => (
              <a key={label} href={href}
                className="text-white/75 hover:text-white text-sm font-medium transition-colors whitespace-nowrap">
                {label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <form onSubmit={handleSearch} className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3 py-1.5">
              <button type="submit">
                <IconSearch className="text-white/60 shrink-0" />
              </button>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-white text-xs placeholder-white/45 outline-none w-28"
                placeholder="Search products..."
              />
            </form>
            {!isAuthenticated ? <></> :
              <button className="relative bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg p-2 transition-colors" aria-label="Cart">
                <Link to="/cart" >
                  <IconCart className="text-white" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-amber-400 text-amber-950 text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center leading-none">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </button>

            }

            {!isAuthenticated ? (<div><Link to="/login" className="bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg px-3 py-1.5 text-sm text-white transition-colors">Login</Link> <Link to="/signup" className="bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg px-3 py-1.5 text-sm text-white transition-colors">Register</Link></div>) : (
              <div>
                <button className="bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg p-2 transition-colors" aria-label="Account">
                  <Link to="/account">
                    <IconUser className="text-white" />
                  </Link>
                </button> <button onClick={handleLogout} className=" bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg px-3 py-1.5 text-sm text-white transition-colors">Logout</button></div>
            )}

          </div>

          <div className="flex md:hidden items-center gap-2">
            <div className="flex md:hidden items-center gap-2">
              {/* Cart Icon linking to Wishlist */}
              <Link to="/cart" className="relative bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg p-2 transition-colors" aria-label="Wishlist">
                <IconCart className="text-white" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-amber-400 text-amber-950 text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center leading-none">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Menu Button */}
              <button onClick={() => setSidebarOpen(true)} aria-label="Open menu"
                className="bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg p-2 transition-colors text-white">
                <IconHamburger open={false} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <MobileSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        cartCount={cartCount}
        onSearch={handleSearch}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
    </>
  );
}