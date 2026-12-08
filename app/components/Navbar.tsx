"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import EnquiryModal from "./EnquiryModal";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [user, setUser] = useState<any>(null);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);
  const [activeMediaDropdown, setActiveMediaDropdown] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const checkUser = () => {
    const storedUser = localStorage.getItem('webUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setUser(null);
    }
  };

  useEffect(() => {
    checkUser();
    window.addEventListener('userStateChange', checkUser);
    return () => window.removeEventListener('userStateChange', checkUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('webUser');
    window.dispatchEvent(new Event('userStateChange'));
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Check if we have scrolled past the hero section threshold
      if (currentScrollY > 150) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Hide second header on scroll down, show on scroll up
      if (currentScrollY > lastScrollY && currentScrollY > 150) {
        setIsVisible(false); // scrolling down
      } else {
        setIsVisible(true); // scrolling up
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <>
      {/* HEADER 1: Transparent over Hero Section */}
      <header 
        className={`absolute top-0 left-0 w-full z-50 bg-transparent px-6 py-2 md:px-12 flex items-center justify-between transition-opacity duration-300 ${
          isScrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        {/* Brand Logo (White) */}
        <Link href="/" className="flex items-center cursor-pointer">
          <Image src="/images/logo-white.png" alt="Earth Sukham" width={200} height={80} className="h-10 sm:h-16 w-auto object-contain" />
        </Link>

        {/* Navigation Links (White) */}
        <nav className="hidden md:flex items-center gap-8 text-white font-medium text-sm">
          <Link href="/about-us" className="hover:text-[#D4A373] transition cursor-pointer">About</Link>
          <Link href="/properties" className="hover:text-[#D4A373] transition cursor-pointer">Properties</Link>
          <Link href="/services" className="hover:text-[#D4A373] transition cursor-pointer">Services</Link>
          <div 
            className="relative"
            onMouseEnter={() => setActiveMediaDropdown(true)}
            onMouseLeave={() => setActiveMediaDropdown(false)}
          >
            <button className="hover:text-[#D4A373] transition cursor-pointer flex items-center gap-1">
              Media
              <svg className={`w-3 h-3 transition-transform ${activeMediaDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>
            {activeMediaDropdown && (
              <div className="absolute top-full left-0 pt-2 w-48 z-50">
                <div className="bg-white rounded-md shadow-lg py-1 border border-gray-100">
                  <Link href="/blogs" className="block px-4 py-2 text-sm text-[#2C2C2C] hover:bg-gray-100 font-medium cursor-pointer">
                    Blogs
                  </Link>
                  <Link href="/career" className="block px-4 py-2 text-sm text-[#2C2C2C] hover:bg-gray-100 font-medium cursor-pointer">
                    Career
                  </Link>
                  <Link href="/tax-benefits" className="block px-4 py-2 text-sm text-[#2C2C2C] hover:bg-gray-100 font-medium cursor-pointer">
                    Tax Benefits
                  </Link>
                  <Link href="/calculators" className="block px-4 py-2 text-sm text-[#2C2C2C] hover:bg-gray-100 font-medium cursor-pointer">
                    Calculators
                  </Link>
                </div>
              </div>
            )}
          </div>
          <Link href="/contact-us" className="hover:text-[#D4A373] transition cursor-pointer">Contact</Link>
        </nav>

        {/* CTA Button and Auth */}
        <div className="flex items-center gap-4">
          {user ? (
            <div 
              className="relative hidden md:block"
              onMouseEnter={() => setActiveDropdown(1)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link 
                href="/profile"
                className="flex items-center cursor-pointer  gap-2 bg-white text-[#2C2C2C] px-4 py-2 rounded shadow-sm hover:bg-gray-50 transition font-medium text-sm cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                Profile
              </Link>
              
              {activeDropdown === 1 && (
                <div className="absolute right-0 top-full pt-2 w-48 z-50">
                  <div className="bg-white cursor-pointer rounded-md shadow-lg py-1 border border-gray-100">
                    <Link href="/profile" className="block px-4 py-2 text-sm text-[#2C2C2C] hover:bg-gray-100 font-medium cursor-pointer">
                      My Profile
                    </Link>
                    <Link href="/saved-properties" className="block px-4 py-2 text-sm text-[#2C2C2C] hover:bg-gray-100 font-medium cursor-pointer">
                      Saved Properties
                    </Link>
                    <Link href="/compareproperties" className="block px-4 py-2 text-sm text-[#2C2C2C] hover:bg-gray-100 font-medium cursor-pointer">
                      Compare Properties
                    </Link>
                    <div className="border-t border-gray-100 my-1"></div>
                    <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 font-medium cursor-pointer">
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link href="/login" className="text-white cursor-pointer  text-sm font-medium hover:text-[#D4A373] transition hidden md:block cursor-pointer">
              Login
            </Link>
          )}
          <button onClick={() => setIsModalOpen(true)} className="hidden md:block bg-[#B58A3D] cursor-pointer text-white px-4 py-2 md:px-6 md:py-2 rounded text-sm font-semibold hover:bg-[#967132] transition shadow-md">
            Enquiry Now
          </button>
          <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-white p-1 ml-1 cursor-pointer">
            <Menu className="w-7 h-7" />
          </button>
        </div>
      </header>


      {/* HEADER 2: Sticky Header (Like Image) */}
      <header 
        className={`fixed top-0 left-0 w-full z-50 bg-[#FBF9F4] px-6 py-2 md:px-12 flex items-center justify-between shadow-sm transition-transform duration-300 ${
          isScrolled 
            ? (isVisible ? 'translate-y-0' : '-translate-y-full') 
            : '-translate-y-full'
        }`}
      >
        {/* Brand Logo (Dark) */}
        <Link href="/" className="flex items-center cursor-pointer">
          <Image src="/images/Logo.png" alt="Earth Sukham" width={200} height={80} className="h-10 sm:h-14 w-auto object-contain" />
        </Link>

        {/* Navigation Links (Dark) */}
        <nav className="hidden md:flex items-center gap-8 text-[#2C2C2C] font-medium text-sm">
          <Link href="/about-us" className="hover:text-[#C19B54] transition cursor-pointer">About</Link>
          <Link href="/properties" className="hover:text-[#C19B54] transition cursor-pointer">Properties</Link>
          <Link href="/services" className="hover:text-[#C19B54] transition cursor-pointer">Services</Link>
          <div 
            className="relative"
            onMouseEnter={() => setActiveMediaDropdown(true)}
            onMouseLeave={() => setActiveMediaDropdown(false)}
          >
            <button className="hover:text-[#C19B54] transition cursor-pointer flex items-center gap-1">
              Media
              <svg className={`w-3 h-3 transition-transform ${activeMediaDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>
            {activeMediaDropdown && (
              <div className="absolute top-full left-0 pt-2 w-48 z-50">
                <div className="bg-white rounded-md shadow-lg py-1 border border-gray-100">
                  <Link href="/blogs" className="block px-4 py-2 text-sm text-[#2C2C2C] hover:bg-gray-100 font-medium cursor-pointer">
                    Blogs
                  </Link>
                  <Link href="/career" className="block px-4 py-2 text-sm text-[#2C2C2C] hover:bg-gray-100 font-medium cursor-pointer">
                    Career
                  </Link>
                  <Link href="/tax-benefits" className="block px-4 py-2 text-sm text-[#2C2C2C] hover:bg-gray-100 font-medium cursor-pointer">
                    Tax Benefits
                  </Link>
                  <Link href="/calculators" className="block px-4 py-2 text-sm text-[#2C2C2C] hover:bg-gray-100 font-medium cursor-pointer">
                    Calculators
                  </Link>
                </div>
              </div>
            )}
          </div>
          <Link href="/contact-us" className="hover:text-[#C19B54] transition cursor-pointer">Contact</Link>
        </nav>

        {/* CTA Button and Auth */}
        <div className="flex items-center gap-4">
          {user ? (
            <div 
              className="relative hidden md:block"
              onMouseEnter={() => setActiveDropdown(2)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link 
                href="/profile"
                className="flex items-center gap-2 bg-white border border-gray-200 text-[#2C2C2C] px-4 py-2 rounded shadow-sm hover:bg-gray-50 transition font-medium text-sm cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                Profile
              </Link>
              
              {activeDropdown === 2 && (
                <div className="absolute right-0 top-full pt-2 w-48 z-50">
                  <div className="bg-white rounded-md shadow-lg py-1 border border-gray-100">
                    <Link href="/profile" className="block px-4 py-2 text-sm text-[#2C2C2C] hover:bg-gray-100 font-medium cursor-pointer">
                      My Profile
                    </Link>
                    <Link href="/saved-properties" className="block px-4 py-2 text-sm text-[#2C2C2C] hover:bg-gray-100 font-medium cursor-pointer">
                      Saved Properties
                    </Link>
                    <Link href="/compareproperties" className="block px-4 py-2 text-sm text-[#2C2C2C] hover:bg-gray-100 font-medium cursor-pointer">
                      Compare Properties
                    </Link>
                    <div className="border-t border-gray-100 my-1"></div>
                    <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 font-medium cursor-pointer">
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link href="/login" className="text-[#2C2C2C] text-sm font-medium hover:text-[#C19B54] transition hidden md:block cursor-pointer">
              Login
            </Link>
          )}
          <button onClick={() => setIsModalOpen(true)} className="hidden md:block bg-[#C19B54] text-white px-4 py-2 md:px-6 md:py-2.5 rounded text-sm font-semibold hover:bg-[#A88648] transition cursor-pointer">
            Enquiry Now
          </button>
          <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-[#2C2C2C] p-1 ml-1 cursor-pointer">
            <Menu className="w-7 h-7" />
          </button>
        </div>
      </header>
      
      <EnquiryModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center space-y-6 animate-in fade-in duration-200 overflow-y-auto py-10">
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-6 right-6 p-2 text-gray-500 hover:text-gray-900 cursor-pointer"
          >
            <X className="w-8 h-8" />
          </button>
          
          <div className="flex flex-col items-center gap-5 text-[22px] font-medium text-[#2C2C2C] mt-8">
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#C19B54] transition cursor-pointer">Home</Link>
            <Link href="/about-us" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#C19B54] transition cursor-pointer">About</Link>
            <Link href="/properties" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#C19B54] transition cursor-pointer">Properties</Link>
            <Link href="/services" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#C19B54] transition cursor-pointer">Services</Link>
            <div className="flex flex-col items-center gap-3">
              <span className="text-[#C19B54] font-semibold">Media</span>
              <div className="flex flex-col items-center gap-2 ml-4">
                <Link href="/blogs" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#C19B54] transition cursor-pointer text-lg">Blogs</Link>
                <Link href="/career" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#C19B54] transition cursor-pointer text-lg">Career</Link>
                <Link href="/tax-benefits" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#C19B54] transition cursor-pointer text-lg">Tax Benefits</Link>
                <Link href="/calculators" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#C19B54] transition cursor-pointer text-lg">Calculators</Link>
              </div>
            </div>
            <Link href="/contact-us" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#C19B54] transition cursor-pointer">Contact</Link>
            
            <div className="w-16 h-px bg-gray-200 my-1"></div>
            
            {user ? (
              <>
                <Link href="/profile" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#C19B54] transition cursor-pointer">My Profile</Link>
                <Link href="/saved-properties" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#C19B54] transition cursor-pointer">Saved Properties</Link>
                <Link href="/compareproperties" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#C19B54] transition cursor-pointer">Compare Properties</Link>
                <button onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }} className="text-red-600 hover:text-red-700 transition cursor-pointer">Logout</button>
              </>
            ) : (
              <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#C19B54] transition cursor-pointer">Login</Link>
            )}

            <button 
              onClick={() => { setIsModalOpen(true); setIsMobileMenuOpen(false); }} 
              className="mt-4 bg-[#B58A3D] text-white px-8 py-3 rounded-full text-lg font-semibold shadow-md hover:bg-[#967132] transition cursor-pointer"
            >
              Enquiry Now
            </button>
          </div>
        </div>
      )}
    </>
  );
}