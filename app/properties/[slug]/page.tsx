"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Share2, Heart, Phone, Download, Bed, Bath, Maximize, CalendarDays, Check, Car, ArrowUp, ArrowDown, Sofa, Dumbbell, Waves, Footprints, Gamepad2, GlassWater, ChevronUp, ChevronDown, QrCode, Link as LinkIcon } from 'lucide-react';
import { FaWhatsapp, FaFacebook, FaTwitter } from 'react-icons/fa';
import QRCode from 'react-qr-code';
import Calculators from '../../components/Calculators';

const SIMILAR_PROPERTIES = [
  {
    id: 1,
    title: "Godrej Township, VTP Blue Waters Township",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&auto=format&fit=crop&q=60",
    type: "3 & 4 BHK Apartments",
    location: "Pimple Nilakh, Pune",
    price: "₹1.75Cr* Onwards"
  },
  {
    id: 2,
    title: "Godrej Township, VTP Blue Waters Township",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&auto=format&fit=crop&q=60",
    type: "3 & 4 BHK Apartments",
    location: "Pimple Nilakh, Pune",
    price: "₹1.75Cr* Onwards"
  },
  {
    id: 3,
    title: "Godrej Township, VTP Blue Waters Township",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&auto=format&fit=crop&q=60",
    type: "3 & 4 BHK Apartments",
    location: "Pimple Nilakh, Pune",
    price: "₹1.75Cr* Onwards"
  },
  {
    id: 4,
    title: "Shapoorji Pallonji Joyville, Sensorium",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&auto=format&fit=crop&q=60",
    type: "2 & 3 BHK Smart Homes",
    location: "Hinjawadi, Pune",
    price: "₹85L* Onwards"
  },
  {
    id: 5,
    title: "Kolte Patil Life Republic",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&auto=format&fit=crop&q=60",
    type: "1, 2 & 3 BHK Apartments",
    location: "Marunji, Hinjawadi, Pune",
    price: "₹45L - 1.2Cr* Onwards"
  },
  {
    id: 6,
    title: "Kharadi Premium Towers, Kohinoor Presidential",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&auto=format&fit=crop&q=60",
    type: "3 & 4.5 BHK Ultra-Luxury",
    location: "Kharadi, Pune",
    price: "₹2.45Cr* Onwards"
  },
  {
    id: 7,
    title: "Lush Meadows Villas, Sobha Elite",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&auto=format&fit=crop&q=60",
    type: "4 BHK Duplex Villas",
    location: "Undri, Pune",
    price: "₹3.80Cr* Onwards"
  }
];

import { useParams } from 'next/navigation';

import { API_BASE_URL } from '../../lib/api';
import { usePropertyActions } from '../../hooks/usePropertyActions';

export default function PropertyDetailsPage() {
  const params = useParams<{ slug: string }>();
  const [isProsOpen, setIsProsOpen] = useState(false);
  const [isConsOpen, setIsConsOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeTab, setActiveTab] = useState('Overview');
  const [property, setProperty] = useState<any>(null);
  const [similarProperties, setSimilarProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const { toggleSave, toggleCompare, isSaved, isCompared } = usePropertyActions();

  useEffect(() => {
    let isMounted = true;
    const loadData = async () => {
      try {
        if (!params?.slug) return;
        
        const res = await fetch(`${API_BASE_URL}/properties/slug/${params.slug}`);
        const data = await res.json();

        if (isMounted && data.success && data.data) {
          setProperty(data.data);
          
          // Update SEO metadata
          if (data.data.seoTitle) {
            document.title = data.data.seoTitle;
          }
          if (data.data.seoDescription) {
            let metaDescription = document.querySelector('meta[name="description"]');
            if (!metaDescription) {
              metaDescription = document.createElement('meta');
              metaDescription.setAttribute('name', 'description');
              document.head.appendChild(metaDescription);
            }
            metaDescription.setAttribute('content', data.data.seoDescription);
          }
          if (data.data.seoKeywords) {
            let metaKeywords = document.querySelector('meta[name="keywords"]');
            if (!metaKeywords) {
              metaKeywords = document.createElement('meta');
              metaKeywords.setAttribute('name', 'keywords');
              document.head.appendChild(metaKeywords);
            }
            metaKeywords.setAttribute('content', data.data.seoKeywords);
          }
        }

        // Fetch similar properties from main properties endpoint
        const allRes = await fetch(`${API_BASE_URL}/properties`);
        const allData = await allRes.json();
        
        if (isMounted && allData.success && allData.properties) {
           const simProps = allData.properties
             .filter((p: any) => p.slug !== params.slug)
             .slice(0, 4);
           setSimilarProperties(simProps);
        }
      } catch (error) {
        console.error("Failed to load property details:", error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    loadData();
    return () => { isMounted = false; };
  }, [params?.slug]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['overview', 'location', 'pros-and-cons', 'amenities', 'pricing-and-unit-plans'];
      let current = 'Overview';
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 140) {
            if (section === 'overview') current = 'Overview';
            if (section === 'location') current = 'Location';
            if (section === 'pros-and-cons') current = 'Pros & Cons';
            if (section === 'amenities') current = 'Amenities';
            if (section === 'pricing-and-unit-plans') current = 'Pricing & Unit Plans';
            if (section === 'calculators') current = 'Calculators';
          }
        }
      }
      
      setActiveTab(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (tab: string) => {
    setActiveTab(tab);
    let id = '';
    if (tab === 'Overview') id = 'overview';
    if (tab === 'Location') id = 'location';
    if (tab === 'Pros & Cons') id = 'pros-and-cons';
    if (tab === 'Amenities') id = 'amenities';
    if (tab === 'Pricing & Unit Plans') id = 'pricing-and-unit-plans';
    if (tab === 'Calculators') id = 'calculators';
    
    if (id) {
      const element = document.getElementById(id);
      if (element) {
        const y = element.getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading property details...</div>;
  }

  if (!property) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Property not found.</div>;
  }

  const getImageUrl = (img?: string) => {
    if (!img) return "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&auto=format&fit=crop&q=80";
    if (img.startsWith('http')) return img;
    const cleanPath = img.replace(/\\/g, '/');
    const finalPath = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
    return `${API_BASE_URL.replace('/api', '')}${finalPath}`;
  };

  const getShareUrl = () => typeof window !== 'undefined' ? window.location.href : '';

  const handleShare = async () => {
    const url = getShareUrl();
    if (navigator.share) {
      try {
        await navigator.share({
          title: property.propertyName,
          text: `Check out this property: ${property.propertyName} at ${property.location || property.city}.`,
          url: url,
        });
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      navigator.clipboard.writeText(url);
      alert('Link copied to clipboard!');
    }
  };

  const mainImage = property.multipleImages && property.multipleImages.length > 0 
    ? getImageUrl(property.multipleImages[0]) 
    : "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&auto=format&fit=crop&q=80";

  const galleryImages = property.multipleImages && property.multipleImages.length > 1 
    ? property.multipleImages.slice(1, 5).map(getImageUrl) 
    : [
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&auto=format&fit=crop&q=60"
      ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* --- HERO BANNER --- */}
      <section className="relative overflow-hidden rounded-2xl m-2">
        <div className="relative h-[260px] w-full md:h-[420px]">
          <Image
            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&auto=format&fit=crop&q=80" 
            alt="Property details banner"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        
        <div className="absolute inset-0 flex items-center">
          <div className="w-full px-6">
            <div className="mx-auto w-full max-w-7xl">
              <div className="max-w-3xl">
                <div className="text-sm font-semibold tracking-[0.2em] text-[#ffffff]">
                  Home / Properties / {property.propertyName}
                </div>
                <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl font-raleway">
                  {property.propertyName}
                </h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto rounded-xl overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.06)] bg-white border border-gray-100 mt-6 relative z-10 mx-4 xl:mx-auto -mt-20">
        
        {/* Header Section */}
        <div className="bg-white px-6 py-5 border-b border-gray-100">
          
          {/* Top Info Bar (Breadcrumbs & Last Updated) */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center text-[12px] md:text-[13px] text-gray-500 mb-4 gap-2">
            <div className="flex items-center flex-wrap gap-1">
              <span className="hover:text-purple-600 cursor-pointer transition-colors">Home</span>
              <span>/</span>
              <span className="hover:text-purple-600 cursor-pointer transition-colors">{property.city || 'Pune'}</span>
              <span>/</span>
              <span className="text-gray-800">{property.propertyName}</span>
             
            </div>
            <div>Last updated: {new Date(property.updatedAt).toLocaleDateString()}</div>
          </div>

          {/* Main Header Content */}
          <div className="flex flex-col md:flex-row justify-between items-start">
            
            {/* Left Column */}
            <div className="flex-1 pr-4">
              <div className="flex items-center flex-wrap gap-4 mb-2">
                <h1 className="text-2xl md:text-[28px] font-semibold text-gray-900 leading-tight">
                  {property.propertyName}
                </h1>
                <div className="flex items-center gap-1.5 text-[#6c2bd9]">
                  <button 
                    onClick={handleShare}
                    className="hover:bg-purple-50 p-1.5 rounded-full transition-colors cursor-pointer"
                  >
                    <Share2 className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => toggleSave(property.id)}
                    className={`hover:bg-purple-50 p-1.5 rounded-full transition-colors cursor-pointer ${isSaved(property.id) ? 'text-red-500' : ''}`}
                  >
                    <Heart className="w-5 h-5" fill={isSaved(property.id) ? "currentColor" : "none"} />
                  </button>
                  <label className="flex items-center gap-2 text-sm text-gray-600 ml-2 cursor-pointer hover:bg-gray-50 px-2 py-1 rounded">
                    <input 
                      type="checkbox" 
                      checked={isCompared(property.id)}
                      onChange={() => toggleCompare(property.id)}
                      className="accent-[#6c2bd9] w-4 h-4"
                    />
                    Compare
                  </label>
                </div>
              </div>
              <p className="text-[13px] text-gray-900 mb-2 font-medium">
                By <span className="text-[#6c2bd9] uppercase tracking-wide cursor-pointer hover:underline">{property.builder || property.developerName || 'Developer Partner'}</span>
              </p>
              <p className="text-[14px] text-gray-500">
                {property.location || property.city}
              </p>
            </div>
            
            {/* Right Column */}
            <div className="mt-6 md:mt-0 flex flex-col items-start md:items-end w-full md:w-auto">
              <div className="flex items-end gap-3 mb-1">
                <span className="text-[28px] md:text-[32px] font-bold text-gray-900 leading-none tracking-tight">{property.tentativeBudget || 'Price on request'}</span>
              </div>
              <div className="text-[13px] text-gray-500 mb-4 w-full md:text-right">
                {property.propertyType}
              </div>
              <a href="tel:+919923901000" className="flex items-center justify-center gap-2 px-6 py-2.5 bg-[#6c2bd9] hover:bg-[#5b21b6] text-white text-[15px] font-medium rounded-md shadow-sm transition-colors w-full md:w-auto cursor-pointer">
                <Phone className="w-4 h-4" />
                Contact Seller
              </a>
            </div>
            
          </div>
        </div>

        {/* Image Gallery */}
        <div className="p-4 md:p-5">
          <div className="flex flex-col lg:flex-row gap-4 h-auto lg:h-[420px]">
            {/* Main Image */}
            <div className="lg:w-[58%] h-[300px] lg:h-full relative rounded-lg overflow-hidden shadow-sm">
              <Image 
                src={mainImage} 
                alt="Property Main View" 
                fill 
                className="object-cover hover:scale-105 transition-transform duration-500"
                unoptimized
              />
            </div>
            
            {/* Right Grid */}
            <div className="lg:w-[42%] grid grid-cols-2 grid-rows-2 gap-3 h-[400px] lg:h-full">
              {galleryImages.map((img: string, idx: number) => (
                <div key={idx} className="relative rounded-lg overflow-hidden shadow-sm">
                  <Image src={img} alt={`Gallery ${idx + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-500" unoptimized />
                </div>
              ))}
              {galleryImages.length < 4 && Array.from({ length: 4 - galleryImages.length }).map((_, idx) => (
                <div key={`empty-${idx}`} className="relative rounded-lg overflow-hidden shadow-sm bg-gray-100 flex items-center justify-center">
                  <span className="text-gray-400 text-xs">No Image</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        
      </div>
      {/* Top Navigation Bar */}
      <div className="sticky top-0 z-50 max-w-7xl mx-auto mt-8 bg-[#b38e41] rounded-t-xl px-3 sm:px-4 md:px-6 py-3 md:py-4 flex flex-wrap justify-center md:justify-start gap-x-3 sm:gap-x-4 md:gap-x-8 gap-y-2 md:gap-y-3 text-white font-medium text-[11.5px] sm:text-[13px] md:text-[15px] shadow-md">
        {['Overview', 'Location', 'Video', 'Pros & Cons', 'Amenities', 'Master & Floor Plans', 'Pricing & Unit Plans', 'Calculators'].map((tab) => (
          <span 
            key={tab}
            onClick={() => handleScrollTo(tab)}
            className={`cursor-pointer transition-colors whitespace-nowrap ${activeTab === tab ? 'border-b-[2px] md:border-b-[3px] border-white pb-1 font-semibold' : 'hover:text-gray-200'}`}
          >
            {tab}
          </span>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (Overview & Location) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Overview Card */}
          <div id="overview" className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden scroll-mt-28">
            <div className="bg-[#fbf9f4] px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-[22px] font-serif text-gray-900 font-semibold">{property.propertyName} Overview</h2>
              {/* <button className="flex items-center gap-2 px-5 py-2 bg-[#15803d] text-white text-[14px] font-medium rounded shadow-sm hover:bg-green-700 transition-colors cursor-pointer">
                Brochure <Download className="w-4 h-4" />
              </button> */}
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                {/* Beds */}
                <div className="border border-[#b38e41]/30 rounded-lg flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 p-3 bg-white hover:shadow-md transition-shadow">
                  <Bed className="w-6 h-6 sm:w-7 sm:h-7 text-[#b38e41] font-light stroke-[1.5]" />
                  <div className="text-center sm:text-left leading-tight">
                    <span className="block text-[14px] sm:text-[15px] font-bold text-gray-800">{property.beds || 'N/A'}</span>
                    <span className="block text-[10px] sm:text-[12px] text-[#b38e41] font-medium uppercase tracking-wider">Beds</span>
                  </div>
                </div>
                {/* Baths */}
                <div className="border border-[#b38e41]/30 rounded-lg flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 p-3 bg-white hover:shadow-md transition-shadow">
                  <Bath className="w-6 h-6 sm:w-7 sm:h-7 text-[#b38e41] font-light stroke-[1.5]" />
                  <div className="text-center sm:text-left leading-tight">
                    <span className="block text-[14px] sm:text-[15px] font-bold text-gray-800">{property.baths || 'N/A'}</span>
                    <span className="block text-[10px] sm:text-[12px] text-[#b38e41] font-medium uppercase tracking-wider">Baths</span>
                  </div>
                </div>
                {/* Area */}
                <div className="border border-[#b38e41]/30 rounded-lg flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 p-3 bg-white hover:shadow-md transition-shadow col-span-2 md:col-span-1">
                  <Maximize className="w-6 h-6 sm:w-7 sm:h-7 text-[#b38e41] font-light stroke-[1.5]" />
                  <div className="text-center sm:text-left leading-tight">
                    <span className="block text-[13px] sm:text-[14px] font-bold text-gray-800 tracking-tight">{property.carpetArea || 'N/A'} sq.ft</span>
                    <span className="block text-[10px] sm:text-[12px] text-[#b38e41] font-medium uppercase tracking-wider">Area</span>
                  </div>
                </div>
                {/* Possession */}
                <div className="border border-[#b38e41]/30 rounded-lg flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 p-3 bg-white hover:shadow-md transition-shadow col-span-2 md:col-span-1">
                  <CalendarDays className="w-6 h-6 sm:w-7 sm:h-7 text-[#b38e41] font-light stroke-[1.5]" />
                  <div className="text-center sm:text-left leading-tight">
                    <span className="block text-[14px] sm:text-[15px] font-bold text-gray-800">{property.possession || 'N/A'}</span>
                    <span className="block text-[10px] sm:text-[12px] text-[#b38e41] font-medium uppercase tracking-wider">Possession</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Location Card */}
          <div id="location" className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden scroll-mt-28">
            <div className="bg-[#fbf9f4] px-6 py-4 border-b border-gray-100">
              <h2 className="text-[22px] font-serif text-gray-900 font-semibold">{property.propertyName} Location</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Side: Data */}
                <div className="flex flex-col justify-center gap-6">
                  <p className="text-gray-800 text-xl font-bold">{property.location || property.city || 'Location not specified'}</p>
                  <p className="text-gray-600 text-[14px]">
                    {property.city && property.location ? `${property.location}, ${property.city}` : property.city || 'Address details not available'}
                  </p>
                  {property.googleMapUrl && (
                    <a 
                      href={property.googleMapUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#b38e41] font-medium hover:underline text-[14px]"
                    >
                      View on Google Maps
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                      </svg>
                    </a>
                  )}
                </div>

                {/* Right Side: Map */}
                <div className="relative h-[250px] md:h-full min-h-[250px] rounded-lg overflow-hidden border border-gray-200 shadow-sm">
                  <iframe
                    src={property.googleMapUrl ? property.googleMapUrl : `https://maps.google.com/maps?q=${encodeURIComponent(property.location || property.city || 'Pune')}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>

          {/* Video Section */}
          {property.youtubeUrl && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden scroll-mt-28">
              <div className="bg-[#fbf9f4] px-6 py-4 border-b border-gray-100">
                <h2 className="text-[22px] font-serif text-gray-900 font-semibold">Property Video</h2>
              </div>
              <div className="p-6">
                <div className="relative w-full aspect-video rounded-lg overflow-hidden">
                  <iframe
                    src={property.youtubeUrl}
                    title="Property Video"
                    className="absolute inset-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          )}

          {/* Pros & Cons Card */}
          <div id="pros-and-cons" className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden scroll-mt-28">
            <div className="bg-[#fbf9f4] px-6 py-4 border-b border-gray-100">
              <h2 className="text-[22px] font-serif text-gray-900 font-semibold">{property.propertyName} Pros & Cons</h2>
            </div>
            <div className="p-6 space-y-4">
              <div 
                className="space-y-3"
                onMouseEnter={() => setIsProsOpen(true)}
                onMouseLeave={() => setIsProsOpen(false)}
              >
                <div className="bg-[#dcfce7] rounded-md px-5 py-3 flex justify-between items-center cursor-pointer hover:bg-[#cbf7d8] transition-colors">
                  <span className="text-gray-800 font-semibold text-[15px]">👍 Pros</span>
                  {isProsOpen ? <ArrowUp className="w-4 h-4 text-gray-800" /> : <ArrowDown className="w-4 h-4 text-gray-800" />}
                </div>
                {isProsOpen && (
                  <ul className="list-disc list-inside space-y-2 text-gray-700 text-[14px] px-2 pb-2">
                    {property.pros && property.pros.length > 0 ? (
                      property.pros.map((pro: string, idx: number) => (
                        <li key={idx}>{pro}</li>
                      ))
                    ) : (
                      <li>No pros listed for this property.</li>
                    )}
                  </ul>
                )}
              </div>

              <div 
                className="space-y-3"
                onMouseEnter={() => setIsConsOpen(true)}
                onMouseLeave={() => setIsConsOpen(false)}
              >
                <div className="bg-[#cda4a4] rounded-md px-5 py-3 flex justify-between items-center cursor-pointer hover:bg-[#bf9797] transition-colors">
                  <span className="text-gray-900 font-semibold text-[15px]">👎 Cons</span>
                  {isConsOpen ? <ArrowUp className="w-4 h-4 text-gray-900" /> : <ArrowDown className="w-4 h-4 text-gray-900" />}
                </div>
                {isConsOpen && (
                  <ul className="list-disc list-inside space-y-2 text-gray-700 text-[14px] px-2 pb-2">
                    {property.cons && property.cons.length > 0 ? (
                      property.cons.map((con: string, idx: number) => (
                        <li key={idx}>{con}</li>
                      ))
                    ) : (
                      <li>No cons listed for this property.</li>
                    )}
                  </ul>
                )}
              </div>
            </div>
          </div>

          {/* Pricing & Unit Plan Card */}
          <div id="pricing-and-unit-plans" className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden scroll-mt-28">
            <div className="bg-[#fbf9f4] px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-[22px] font-serif text-gray-900 font-semibold">{property.propertyName} Pricing & Unit Plan</h2>
              {/* <button className="flex items-center gap-1.5 px-4 py-1.5 bg-[#15803d] text-white text-[13px] font-medium rounded shadow-sm hover:bg-green-700 transition-colors cursor-pointer">
                Price Sheet <Download className="w-3.5 h-3.5" />
              </button> */}
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                {/* Left Side: Tabs and Specs */}
                <div>
                  {property.configurationTypology && property.configurationTypology.length > 0 ? (
                    <>
                      <div className="flex gap-6 border-b border-gray-200 mb-6">
                        {property.configurationTypology.map((config: any, idx: number) => (
                          <button 
                            key={idx}
                            className={`${idx === 0 ? 'text-[17px] font-bold text-gray-900' : 'text-[17px] font-bold text-[#b38e41]'} ${idx === 0 ? '' : 'border-b-2 border-[#b38e41]'} pb-2 cursor-pointer`}
                          >
                            {config.typology}BHK
                          </button>
                        ))}
                      </div>
                      
                      <p className="text-gray-700 font-medium text-[15px] mb-8">{property.configurationTypology[0].size} Sqft</p>
                      
                      <div className="flex flex-wrap gap-4">
                        <div className="border border-[#b38e41]/50 rounded-sm px-4 py-2 flex flex-col items-center justify-center min-w-[70px]">
                          <div className="flex items-center gap-1.5 mb-0.5">
                            <Bed className="w-4 h-4 text-[#b38e41] stroke-[1.5]" />
                            <span className="text-[13px] font-bold text-gray-800">{property.configurationTypology[0].typology}</span>
                          </div>
                          <span className="text-[10px] text-[#b38e41] font-semibold">Beds</span>
                        </div>
                        <div className="border border-[#b38e41]/50 rounded-sm px-4 py-2 flex flex-col items-center justify-center min-w-[70px]">
                          <div className="flex items-center gap-1.5 mb-0.5">
                            <Bath className="w-4 h-4 text-[#b38e41] stroke-[1.5]" />
                            <span className="text-[13px] font-bold text-gray-800">{property.baths || 'N/A'}</span>
                          </div>
                          <span className="text-[10px] text-[#b38e41] font-semibold">Baths</span>
                        </div>
                        <div className="border border-[#b38e41]/50 rounded-sm px-4 py-2 flex flex-col items-center justify-center min-w-[70px]">
                          <div className="flex items-center gap-1.5 mb-0.5">
                            <Sofa className="w-4 h-4 text-[#b38e41] stroke-[1.5]" />
                            <span className="text-[13px] font-bold text-gray-800">₹{property.configurationTypology[0].budget}</span>
                          </div>
                          <span className="text-[10px] text-[#b38e41] font-semibold">Budget</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <p className="text-gray-500">No configuration details available.</p>
                  )}
                </div>

                {/* Right Side: Floor Plan */}
                <div className="relative h-[220px] w-full rounded-lg overflow-hidden mix-blend-multiply">
                  <Image src="https://images.unsplash.com/photo-1600607686527-6fb886090705?w=800&auto=format&fit=crop&q=80" alt="Floor Plan" fill className="object-contain" />
                </div>
              </div>
            </div>
          </div>

          {/* Amenities Card */}
          <div id="amenities" className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden scroll-mt-28">
            <div className="bg-[#fbf9f4] px-6 py-4 border-b border-gray-100">
              <h2 className="text-[22px] font-serif text-gray-900 font-semibold">{property.propertyName} Amenities</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {[
                  { icon: Dumbbell, label: 'Gymnasium' },
                  { icon: Waves, label: 'Swimming Pool' },
                  { icon: Footprints, label: 'Jogging Track' },
                  { icon: Dumbbell, label: 'Gymnasium' },
                  { icon: Waves, label: 'Swimming Pool' },
                  { icon: Footprints, label: 'Jogging Track' },
                  { icon: Car, label: 'Car Parking' },
                  { icon: Gamepad2, label: 'Indoor Games' },
                  { icon: GlassWater, label: 'Party Hall' },
                  { icon: Car, label: 'Car Parking' },
                  { icon: Gamepad2, label: 'Indoor Games' },
                  { icon: GlassWater, label: 'Party Hall' },
                ].map((amenity, idx) => (
                  <div key={idx} className="border border-[#b38e41]/30 rounded-md p-3 flex flex-col items-center justify-center gap-2">
                    <amenity.icon className="w-6 h-6 text-[#b38e41] stroke-[1.5]" />
                    <span className="text-[11px] text-[#b38e41] font-medium text-center">{amenity.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Property Details Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-[#fbf9f4] px-6 py-4 border-b border-gray-100">
              <h2 className="text-[22px] font-serif text-gray-900 font-semibold">Property Details</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <span className="text-[12px] text-gray-500 font-medium uppercase tracking-wider">Builder</span>
                    <p className="text-[15px] font-semibold text-gray-900">{property.builder || 'N/A'}</p>
                  </div>
                  <div>
                    <span className="text-[12px] text-gray-500 font-medium uppercase tracking-wider">Project</span>
                    <p className="text-[15px] font-semibold text-gray-900">{property.project || 'N/A'}</p>
                  </div>
                  <div>
                    <span className="text-[12px] text-gray-500 font-medium uppercase tracking-wider">RERA Number</span>
                    <p className="text-[15px] font-semibold text-gray-900">{property.reraNumber || 'N/A'}</p>
                  </div>
                  <div>
                    <span className="text-[12px] text-gray-500 font-medium uppercase tracking-wider">Configuration</span>
                    <p className="text-[15px] font-semibold text-gray-900">{property.configuration || 'N/A'}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <span className="text-[12px] text-gray-500 font-medium uppercase tracking-wider">Quotation</span>
                    <p className="text-[15px] font-semibold text-gray-900">{property.quotation || 'N/A'}</p>
                  </div>
                  <div>
                    <span className="text-[12px] text-gray-500 font-medium uppercase tracking-wider">USP</span>
                    <p className="text-[15px] font-semibold text-gray-900">{property.usp || 'N/A'}</p>
                  </div>
                  <div>
                    <span className="text-[12px] text-gray-500 font-medium uppercase tracking-wider">Demerit</span>
                    <p className="text-[15px] font-semibold text-gray-900">{property.demerit || 'N/A'}</p>
                  </div>
                  <div>
                    <span className="text-[12px] text-gray-500 font-medium uppercase tracking-wider">Client Remark</span>
                    <p className="text-[15px] font-semibold text-gray-900">{property.clientRemark || 'N/A'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Financial Metrics Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-[#fbf9f4] px-6 py-4 border-b border-gray-100">
              <h2 className="text-[22px] font-serif text-gray-900 font-semibold">Investment Metrics</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-[#f8f6f0] rounded-lg">
                  <span className="block text-[12px] text-gray-500 font-medium uppercase">Cap Appreciation</span>
                  <span className="block text-[18px] font-bold text-[#b38e41]">{property.capAppreciation || 'N/A'}</span>
                </div>
                <div className="text-center p-4 bg-[#f8f6f0] rounded-lg">
                  <span className="block text-[12px] text-gray-500 font-medium uppercase">YoY ROI</span>
                  <span className="block text-[18px] font-bold text-[#b38e41]">{property.yoyRoi || 'N/A'}</span>
                </div>
                <div className="text-center p-4 bg-[#f8f6f0] rounded-lg">
                  <span className="block text-[12px] text-gray-500 font-medium uppercase">PSF Rate</span>
                  <span className="block text-[18px] font-bold text-[#b38e41]">{property.psfRate || 'N/A'}</span>
                </div>
                <div className="text-center p-4 bg-[#f8f6f0] rounded-lg">
                  <span className="block text-[12px] text-gray-500 font-medium uppercase">CP Margin</span>
                  <span className="block text-[18px] font-bold text-[#b38e41]">{property.cpMargin || 'N/A'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* QR Codes Card */}
          {property.reraNumber && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-[#fbf9f4] px-6 py-4 border-b border-gray-100">
                <h2 className="text-[22px] font-serif text-gray-900 font-semibold">RERA Verification</h2>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <div className="w-32 h-32 bg-white border-2 border-gray-200 p-2 rounded-lg flex items-center justify-center">
                    <QRCode
                      value={`https://maharera.mahaonline.gov.in/SearchList/Search?searchText=${property.reraNumber}`}
                      size={120}
                      level="H"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="mb-2">
                      <span className="text-[12px] text-gray-500 font-medium uppercase tracking-wider">RERA Number</span>
                      <p className="text-[16px] font-bold text-gray-900">{property.reraNumber}</p>
                    </div>
                    <p className="text-[13px] text-gray-600 leading-relaxed">
                      Scan the QR code to verify this property's RERA registration on the official Maharashtra RERA portal.
                    </p>
                    <a 
                      href={`https://maharera.mahaonline.gov.in/SearchList/Search?searchText=${property.reraNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-3 text-[#b38e41] font-medium hover:underline text-[14px]"
                    >
                      Verify on RERA Portal
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Project Approved By Card */}
          {/* <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-[#fbf9f4] px-6 py-4 border-b border-gray-100">
              <h2 className="text-[22px] font-serif text-gray-900 font-semibold">Project Approved By</h2>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-4">
                {['citibank', 'Bank of Baroda', 'Bank of India', 'Union Bank'].map((bank, idx) => (
                  <div key={idx} className="border border-gray-200 rounded-md px-4 py-3 min-w-[120px] flex items-center justify-center shadow-sm">
                    <span className="text-sm font-bold text-gray-700">{bank}</span>
                  </div>
                ))}
              </div>
            </div>
          </div> */}

       

          {/* Calculators Card */}
          <div id="calculators" className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden scroll-mt-28">
            <div className="bg-[#fbf9f4] px-6 py-4 border-b border-gray-100">
              <h2 className="text-[22px] font-serif text-gray-900 font-semibold">Financial Calculators</h2>
            </div>
            <div className="p-0">
              <Calculators />
            </div>
          </div>

        </div>

        {/* Right Column (Form) */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-[0_4px_25px_rgb(0,0,0,0.08)] border border-gray-100 p-6 sticky top-10">
            <h3 className="text-[22px] font-serif text-center text-gray-900 mb-6 font-semibold">Call Me Instantly</h3>
            
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <input type="text" placeholder="Enter Your Name" className="w-full px-4 py-3 border border-gray-200 rounded-md text-[14px] focus:outline-none focus:ring-1 focus:ring-[#b38e41] focus:border-[#b38e41] transition-colors" />
              </div>
              <div className="flex gap-2">
                <div className="px-3 py-3 border border-gray-200 rounded-md text-[14px] bg-gray-50 flex items-center font-medium text-gray-700">
                  +91
                </div>
                <input type="tel" placeholder="Enter Your Phone Number" className="flex-1 px-4 py-3 border border-gray-200 rounded-md text-[14px] focus:outline-none focus:ring-1 focus:ring-[#b38e41] focus:border-[#b38e41] transition-colors" />
              </div>
              
              <button className="w-full bg-[#9c7827] hover:bg-[#85651f] text-white py-3.5 rounded-md text-[16px] font-semibold shadow-md transition-colors mt-2 cursor-pointer">
                Request CallBack
              </button>
            </form>

            <div className="mt-5 text-[12px] text-gray-500 leading-snug">
              By Continuing, You,Rr Agreeing To The <a href="#" className="text-[#0ea5e9] hover:underline cursor-pointer">Terms And Conditions</a>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-gray-800 mt-0.5 shrink-0" />
                <span className="text-[13px] text-gray-800 font-semibold">Assured Callback In 5 Mins</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-gray-800 mt-0.5 shrink-0" />
                <span className="text-[13px] text-gray-800 font-semibold leading-snug">We Are Authorised Channel Partner For This Project</span>
              </div>
            </div>

            <div className="mt-6 bg-[#f4f4f4] rounded-lg p-4 flex items-center gap-3">
              <a href="https://wa.me/919923901000" target="_blank" rel="noopener noreferrer" className="w-11 h-11 bg-[#25d366] rounded-full flex items-center justify-center shrink-0 text-white shadow-sm hover:scale-105 transition-transform">
                <FaWhatsapp className="w-6 h-6" />
              </a>
              <div>
                <div className="text-[15px] font-bold text-gray-900">
                  <a href="tel:+919923901000" className="hover:text-[#9c7827] transition-colors">+91 9923 90 1000</a> | <a href="tel:+917074001000" className="hover:text-[#9c7827] transition-colors">+91 7074 00 1000</a>
                </div>
                <div className="text-[12px] text-gray-600 font-medium">Contact Helpdesk (Chat Only)</div>
              </div>
            </div>
            
          </div>
        </div>

      </div>

      {/* Similar Properties Section */}
      <div className="max-w-7xl mx-auto mt-16">
        <h2 className="text-[28px] font-serif text-gray-900 font-semibold mb-8 text-center md:text-left">Similar Properties in Pune</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {similarProperties.slice(0, 4).map((property: any) => (
            <a href={`/properties/${property.slug}`} key={property.id} className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow flex flex-col cursor-pointer">
              <div className="relative h-48 w-full overflow-hidden">
                <Image src={property.multipleImages && property.multipleImages.length > 0 ? getImageUrl(property.multipleImages[0]) : "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&auto=format&fit=crop&q=60"} alt={property.propertyName || 'Property'} fill className="object-cover group-hover:scale-105 transition-transform duration-500" unoptimized />
                <div 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleSave(property.id);
                  }}
                  className={`absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-1.5 rounded-full shadow-sm transition-colors cursor-pointer ${isSaved(property.id) ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
                >
                  <Heart className="w-4 h-4" fill={isSaved(property.id) ? "currentColor" : "none"} />
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-bold text-gray-900 text-lg leading-tight mb-2 line-clamp-1">{property.propertyName}</h3>
                <div className="text-[13px] font-medium text-[#b38e41] mb-1">{property.propertyType || 'Residences'}</div>
                <div className="text-[13px] text-gray-500 mb-4">{property.location || property.city}</div>
                
                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] text-gray-500 font-medium">Starting at</div>
                    <div className="font-bold text-gray-900">{property.quotation ? `₹${property.quotation}` : (property.tentativeBudget || 'Price on request')}</div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#fbf9f4] flex items-center justify-center text-[#b38e41] group-hover:bg-[#b38e41] group-hover:text-white transition-colors">
                    <ArrowUp className="w-4 h-4 rotate-45" />
                  </div>
                </div>
                <div className="mt-2 text-[11px] text-gray-400">
                  {property.beds && `${property.beds} Beds`} {property.baths && `• ${property.baths} Baths`} {property.carpetArea && `• ${property.carpetArea} sq.ft`}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

    </div>
  );
}
