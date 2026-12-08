"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, IndianRupee, BedDouble, BarChart3, ChevronDown, Zap, ChevronRight, X, MapPin, Square, Calendar, Home } from "lucide-react";
import SearchResults from "./SearchResults";

const budgetOptions = ["Under 50 Lacs", "50 Lacs - 1 Cr", "1 Cr - 2 Cr", "Above 2 Cr"];
const locationOptions = ["Hinjawadi", "Kharadi", "Wakad", "Baner", "Viman Nagar", "Pashan", "Aundh", "Koregaon Park"];
const carpetAreaOptions = ["Under 500 sqft", "500 - 1000 sqft", "1000 - 1500 sqft", "1500 - 2000 sqft", "Above 2000 sqft"];
const possessionOptions = ["Ready to Move", "Within 6 Months", "Within 1 Year", "Above 1 Year"];
const typologyOptions = ["1 BHK", "2 BHK", "3 BHK", "4 BHK", "Villa", "Penthouse", "Studio"];
const topLocations = ["Hinjawadi", "Kharadi", "Wakad", "Baner", "Viman Nagar"];

export default function HeroSection() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [selectedBudget, setSelectedBudget] = useState("Budget");
  const [selectedLocation, setSelectedLocation] = useState("Location");
  const [selectedCarpetArea, setSelectedCarpetArea] = useState("Carpet Area");
  const [selectedPossession, setSelectedPossession] = useState("Possession");
  const [selectedTypology, setSelectedTypology] = useState("Typology");
  const [searchQuery, setSearchQuery] = useState("");
  const buyerCount = 2000;
  const [activePropertyType, setActivePropertyType] = useState("RESIDENTIAL");
  const [selectedTopLocation, setSelectedTopLocation] = useState<string | null>(null);
  const [buyRent, setBuyRent] = useState("Buy");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchQuery) params.append("query", searchQuery);
    if (selectedBudget !== "Budget") params.append("budget", selectedBudget);
    if (selectedLocation !== "Location") params.append("location", selectedLocation);
    if (selectedCarpetArea !== "Carpet Area") params.append("carpetArea", selectedCarpetArea);
    if (selectedPossession !== "Possession") params.append("possession", selectedPossession);
    if (selectedTypology !== "Typology") params.append("typology", selectedTypology);
    if (activePropertyType) params.append("propertyType", activePropertyType);
    if (selectedTopLocation) params.append("topLocation", selectedTopLocation);
    if (buyRent) params.append("buyRent", buyRent);
    
    router.push(`/?${params.toString()}`, { scroll: false });
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center bg-black flex-col mb-72 md:mb-24">
      {/* Background Video Overlay */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      >
        <source src="/images/hero.mp4" type="video/mp4" />
      </video>
      
      {/* Floating Content Wrapper */}
      <div className="absolute bottom-0  translate-y-1/2 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-20">
        
        {/* Left-Aligned Text Content (Positioned directly above the search box) */}
        <div className="absolute bottom-full left-0 w-full flex flex-col items-start space-y-6 mb-2">
          {/* Active Counter Badge */}
          <div className="flex items-center ml-10 gap-2 bg-black/20 backdrop-blur-md border border-white/10 px-5 py-2.5 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.1)] transition-transform hover:scale-105 duration-300">
            <div className="flex -space-x-2 mr-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className={`w-7 h-7 rounded-full border-2 border-black/50 bg-gray-300 bg-cover bg-center`} style={{ backgroundImage: `url(https://i.pravatar.cc/100?img=${i + 10})` }} />
              ))}
            </div>
            <span className="text-[#E5BA73] font-bold text-lg md:text-xl">{buyerCount.toLocaleString()}+</span>
            <span className="text-white/90 text-xs md:text-sm font-medium tracking-wider uppercase">Happy Property Buyers</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl max-w-3xl ml-10 font-serif leading-tight text-white text-left tracking-wide drop-shadow-lg">
            Find Your <span className="text-[#E5BA73] font-bold">Perfect Home</span> With Earth Sukham
          </h1>
        </div>

        {/* Floating Search Box */}
        <div className="w-full bg-white mt-10 rounded-3xl p-4 md:p-6 shadow-2xl" ref={dropdownRef}>
          
          {/* Property Type Tabs */}
          <div className="flex gap-2 mb-4 justify-between items-center">
            <div className="flex gap-2">
              {["RESIDENTIAL", "COMMERCIAL"].map((type) => (
                <button
                  key={type}
                  onClick={() => setActivePropertyType(type)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
                    activePropertyType === type
                      ? "bg-[#B58A3D] text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
            <Link 
              href="/post-property"
              className="flex items-center gap-2 bg-white text-[#C19B54] px-6 py-2.5 rounded-full font-bold hover:bg-gray-50 transition shadow-sm cursor-pointer"
            >
              <Zap className="w-4 h-4 fill-[#C19B54]" />
              Are you a Property Owner?
              <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          {/* Top Locations */}
          {/* <div className="mb-4">
            <p className="text-sm font-medium text-gray-500 mb-2">Top Locations</p>
            <div className="flex flex-wrap gap-2">
              {topLocations.map((location) => (
                <button
                  key={location}
                  onClick={() => setSelectedTopLocation(selectedTopLocation === location ? null : location)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition cursor-pointer ${
                    selectedTopLocation === location
                      ? "bg-[#C19B54] text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {location}
                </button>
              ))}
            </div>
          </div> */}

          {/* Search Input with Buy/Rent Toggle */}
          <div className="flex flex-col md:flex-row items-center gap-4 mb-4 bg-white rounded-2xl pb-4 border-b border-gray-100 md:border-none md:pb-0">
            <div className="flex items-center gap-2 mr-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="buyRent"
                  value="Buy"
                  checked={buyRent === "Buy"}
                  onChange={(e) => setBuyRent(e.target.value)}
                  className="w-4 h-4 text-[#B58A3D] accent-[#B58A3D]"
                />
                <span className="text-sm font-medium text-gray-700">Buy</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="buyRent"
                  value="Rent"
                  checked={buyRent === "Rent"}
                  onChange={(e) => setBuyRent(e.target.value)}
                  className="w-4 h-4 text-[#B58A3D] accent-[#B58A3D]"
                />
                <span className="text-sm font-medium text-gray-700">Rent</span>
              </label>
            </div>
            <div className="flex items-center flex-1 w-full relative">
              <Search className="text-slate-400 absolute left-3 w-6 h-6" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Search for locality, landmark, project, or builder" 
                className="w-full text-gray-700 bg-transparent py-3 pl-12 pr-4 text-base md:text-lg focus:outline-none placeholder-gray-400"
              />
            </div>
            <button 
              onClick={handleSearch}
              className="hidden md:flex items-center gap-2 bg-[#B58A3D] text-white px-8 py-2 rounded-xl hover:bg-[#96702e] transition font-bold shadow-md mx-2 cursor-pointer"
            >
              SEARCH
            </button>
          </div>

          {/* Bottom Filters Row */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 w-full">
            {/* Left Side Filters */}
            <div className="flex flex-col md:flex-row items-center gap-3 w-full md:w-auto">
              
              {/* Location Dropdown */}
              <div className="relative w-full md:w-auto">
                <button 
                  onClick={() => setActiveDropdown(activeDropdown === 'location' ? null : 'location')}
                  className={`w-full md:w-auto justify-between flex items-center cursor-pointer gap-2 px-4 py-2.5 border rounded-lg text-sm font-medium transition ${activeDropdown === 'location' ? 'border-[#C19B54] bg-gray-50 text-gray-800' : 'border-gray-300 bg-white text-gray-600 hover:bg-gray-50'}`}
                >
                  <div className="flex items-center gap-2">
                    <MapPin className={`w-4 h-4 transition-colors ${activeDropdown === 'location' ? 'text-[#C19B54]' : 'text-gray-500'}`} />
                    {selectedLocation}
                  </div>
                  <ChevronDown className={`w-4 h-4 ml-1 transition-transform ${activeDropdown === 'location' ? 'rotate-180 text-[#C19B54]' : 'text-gray-500'}`} />
                </button>
                
                {activeDropdown === 'location' && (
                  <div className="absolute top-full left-0 mt-2 w-full md:w-56 bg-white border border-gray-100 rounded-lg shadow-xl z-50 overflow-hidden">
                    {locationOptions.map(option => (
                      <button
                        key={option}
                        onClick={() => { setSelectedLocation(option); setActiveDropdown(null); }}
                        className="w-full cursor-pointer text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#C19B54] transition border-b border-gray-50 last:border-none"
                      >
                        {option}
                      </button>
                    ))}
                    {selectedLocation !== "Location" && (
                      <button onClick={() => { setSelectedLocation("Location"); setActiveDropdown(null); }} className="w-full cursor-pointer text-left px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition border-t border-gray-100 bg-gray-50">Clear Selection</button>
                    )}
                  </div>
                )}
              </div>

              {/* Carpet Area Dropdown */}
              <div className="relative w-full md:w-auto">
                <button 
                  onClick={() => setActiveDropdown(activeDropdown === 'carpetArea' ? null : 'carpetArea')}
                  className={`w-full md:w-auto justify-between flex items-center cursor-pointer gap-2 px-4 py-2.5 border rounded-lg text-sm font-medium transition ${activeDropdown === 'carpetArea' ? 'border-[#C19B54] bg-gray-50 text-gray-800' : 'border-gray-300 bg-white text-gray-600 hover:bg-gray-50'}`}
                >
                  <div className="flex items-center gap-2">
                    <Square className={`w-4 h-4 transition-colors cursor-pointer ${activeDropdown === 'carpetArea' ? 'text-[#C19B54]' : 'text-gray-500'}`} />
                    {selectedCarpetArea}
                  </div>
                  <ChevronDown className={`w-4 h-4 ml-1 transition-transform cursor-pointer ${activeDropdown === 'carpetArea' ? 'rotate-180 text-[#C19B54]' : 'text-gray-500'}`} />
                </button>

                {activeDropdown === 'carpetArea' && (
                  <div className="absolute top-full left-0 mt-2 w-full md:w-56 cursor-pointer bg-white border border-gray-100 rounded-lg shadow-xl z-50 overflow-hidden">
                    {carpetAreaOptions.map(option => (
                      <button
                        key={option}
                        onClick={() => { setSelectedCarpetArea(option); setActiveDropdown(null); }}
                        className="w-full cursor-pointer text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#C19B54] transition border-b border-gray-50 last:border-none"
                      >
                        {option}
                      </button>
                    ))}
                    {selectedCarpetArea !== "Carpet Area" && (
                      <button onClick={() => { setSelectedCarpetArea("Carpet Area"); setActiveDropdown(null); }} className="w-full text-left px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition border-t border-gray-100 bg-gray-50">Clear Selection</button>
                    )}
                  </div>
                )}
              </div>

              {/* Budget Dropdown */}
              <div className="relative w-full md:w-auto">
                <button 
                  onClick={() => setActiveDropdown(activeDropdown === 'budget' ? null : 'budget')}
                  className={`w-full md:w-auto justify-between flex items-center cursor-pointer gap-2 px-4 py-2.5 border rounded-lg text-sm font-medium transition ${activeDropdown === 'budget' ? 'border-[#C19B54] bg-gray-50 text-gray-800' : 'border-gray-300 bg-white text-gray-600 hover:bg-gray-50'}`}
                >
                  <div className="flex items-center gap-2">
                    <IndianRupee className={`w-4 h-4 transition-colors ${activeDropdown === 'budget' ? 'text-[#C19B54]' : 'text-gray-500'}`} />
                    {selectedBudget}
                  </div>
                  <ChevronDown className={`w-4 h-4 ml-1 transition-transform ${activeDropdown === 'budget' ? 'rotate-180 text-[#C19B54]' : 'text-gray-500'}`} />
                </button>
                
                {activeDropdown === 'budget' && (
                  <div className="absolute top-full left-0 mt-2 w-full md:w-56 bg-white border border-gray-100 rounded-lg shadow-xl z-50 overflow-hidden">
                    {budgetOptions.map(option => (
                      <button
                        key={option}
                        onClick={() => { setSelectedBudget(option); setActiveDropdown(null); }}
                        className="w-full cursor-pointer text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#C19B54] transition border-b border-gray-50 last:border-none"
                      >
                        {option}
                      </button>
                    ))}
                    {selectedBudget !== "Budget" && (
                      <button onClick={() => { setSelectedBudget("Budget"); setActiveDropdown(null); }} className="w-full cursor-pointer text-left px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition border-t border-gray-100 bg-gray-50">Clear Selection</button>
                    )}
                  </div>
                )}
              </div>

              {/* Possession Dropdown */}
              <div className="relative w-full md:w-auto">
                <button 
                  onClick={() => setActiveDropdown(activeDropdown === 'possession' ? null : 'possession')}
                  className={`w-full md:w-auto justify-between flex items-center gap-2 cursor-pointer px-4 py-2.5 border rounded-lg text-sm font-medium transition ${activeDropdown === 'possession' ? 'border-[#C19B54] bg-gray-50 text-gray-800' : 'border-gray-300 bg-white text-gray-600 hover:bg-gray-50'}`}
                >
                  <div className="flex items-center gap-2">
                    <Calendar className={`w-4 h-4 transition-colors ${activeDropdown === 'possession' ? 'text-[#C19B54]' : 'text-gray-500'}`} />
                    {selectedPossession}
                  </div>
                  <ChevronDown className={`w-4 h-4 ml-1 transition-transform ${activeDropdown === 'possession' ? 'rotate-180 text-[#C19B54]' : 'text-gray-500'}`} />
                </button>

                {activeDropdown === 'possession' && (
                  <div className="absolute top-full left-0 mt-2 w-full md:w-56 cursor-pointer bg-white border border-gray-100 rounded-lg shadow-xl z-50 overflow-hidden">
                    {possessionOptions.map(option => (
                      <button
                        key={option}
                        onClick={() => { setSelectedPossession(option); setActiveDropdown(null); }}
                        className="w-full text-left cursor-pointer px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#C19B54] transition border-b border-gray-50 last:border-none"
                      >
                        {option}
                      </button>
                    ))}
                    {selectedPossession !== "Possession" && (
                      <button onClick={() => { setSelectedPossession("Possession"); setActiveDropdown(null); }} className="w-full text-left px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition border-t border-gray-100 bg-gray-50">Clear Selection</button>
                    )}
                  </div>
                )}
              </div>

              {/* Typology Dropdown */}
              <div className="relative w-full md:w-auto">
                <button 
                  onClick={() => setActiveDropdown(activeDropdown === 'typology' ? null : 'typology')}
                  className={`w-full md:w-auto justify-between flex items-center gap-2 cursor-pointer px-4 py-2.5 border rounded-lg text-sm font-medium transition ${activeDropdown === 'typology' ? 'border-[#C19B54] bg-gray-50 text-gray-800' : 'border-gray-300 bg-white text-gray-600 hover:bg-gray-50'}`}
                >
                  <div className="flex items-center gap-2">
                    <Home className={`w-4 h-4 transition-colors ${activeDropdown === 'typology' ? 'text-[#C19B54]' : 'text-gray-500'}`} />
                    {selectedTypology}
                  </div>
                  <ChevronDown className={`w-4 h-4 ml-1 transition-transform ${activeDropdown === 'typology' ? 'rotate-180 text-[#C19B54]' : 'text-gray-500'}`} />
                </button>

                {activeDropdown === 'typology' && (
                  <div className="absolute top-full left-0 mt-2 w-full md:w-56 cursor-pointer bg-white border border-gray-100 rounded-lg shadow-xl z-50 overflow-hidden">
                    {typologyOptions.map(option => (
                      <button
                        key={option}
                        onClick={() => { setSelectedTypology(option); setActiveDropdown(null); }}
                        className="w-full text-left cursor-pointer px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#C19B54] transition border-b border-gray-50 last:border-none"
                      >
                        {option}
                      </button>
                    ))}
                    {selectedTypology !== "Typology" && (
                      <button onClick={() => { setSelectedTypology("Typology"); setActiveDropdown(null); }} className="w-full text-left px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition border-t border-gray-100 bg-gray-50">Clear Selection</button>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Right Side Button */}
          
            <button 
              onClick={handleSearch}
              className="md:hidden w-full flex items-center justify-center gap-2 bg-gray-900 text-white px-8 py-3 rounded-xl hover:bg-black transition font-bold shadow-md mt-2 cursor-pointer"
            >
              SEARCH
            </button>
          </div>
        </div>

        {/* Live Search Results Dropdown */}
        {(searchQuery.trim().length > 0 || selectedBudget !== "Budget" || selectedLocation !== "Location" || selectedCarpetArea !== "Carpet Area" || selectedPossession !== "Possession" || selectedTypology !== "Typology" || selectedTopLocation !== null) && (
          <div className="absolute top-full left-0 mt-4 w-full bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden border border-gray-100 z-50">
            <button 
              onClick={() => {
                setSearchQuery("");
                setSelectedBudget("Budget");
                setSelectedLocation("Location");
                setSelectedCarpetArea("Carpet Area");
                setSelectedPossession("Possession");
                setSelectedTypology("Typology");
                setSelectedTopLocation(null);
              }}
              className="absolute top-4 right-4 z-50 p-2 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-500 transition"
              title="Clear Search"
            >
              <X size={20} />
            </button>
            <SearchResults 
              query={searchQuery} 
              hasSearched={true} 
              activePropertyType={activePropertyType}
              activeBudget={selectedBudget === "Budget" ? "" : selectedBudget}
              activeLocation={selectedLocation === "Location" ? "" : selectedLocation}
              activeCarpetArea={selectedCarpetArea === "Carpet Area" ? "" : selectedCarpetArea}
              activePossession={selectedPossession === "Possession" ? "" : selectedPossession}
              activeTypology={selectedTypology === "Typology" ? "" : selectedTypology}
              activeTopLocation={selectedTopLocation || ""}
              buyRent={buyRent}
            />
          </div>
        )}
      </div>
    </section>
  );
}