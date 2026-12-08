"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    date: "12 JUL",
    category: "Business",
    author: "By Ellinien Loma",
    title: "Innovative Solutions for every Business Success",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800",
    date: "15 JUL",
    category: "Business",
    author: "By John Smith",
    title: "Harnessing Digital Transform a Roadmap Businesses",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800",
    date: "20 JUL",
    category: "Technology",
    author: "By Sarah Johnson",
    title: "The Future of Smart Homes and IoT Integration",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
    date: "25 JUL",
    category: "Real Estate",
    author: "By Michael Brown",
    title: "Sustainable Living: Green Building Trends in 2024",
  },
];

export default function BlogSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const postsPerPage = 2;

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? Math.max(0, blogPosts.length - postsPerPage) : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev + postsPerPage >= blogPosts.length ? 0 : prev + 1
    );
  };

  const displayedPosts = blogPosts.slice(currentIndex, currentIndex + postsPerPage);

  return (
    <section className="py-16 md:py-24 bg-[#FAF6F0] text-zinc-900 py-24 px-6 sm:px-12 lg:px-20 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="text-sm font-semibold tracking-[0.2em] text-[#C19B54] uppercase">
            Read Blogs
          </div>

          <div className="mt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <h2 className="text-[32px] md:text-5xl font-serif leading-snug text-gray-900">
              Strategies and <span className="text-[#C19B54]">Insights.</span>
            </h2>

            <div className="flex items-center justify-between lg:justify-end gap-8 lg:gap-16 lg:flex-1">
              <p className="text-[13px] md:text-[14px] text-gray-500 leading-relaxed font-medium max-w-[300px]">
                Developing personalized customer journeys to increase satisfaction and loyalty.
              </p>

              <div className="flex gap-3 shrink-0">
                <button
                  onClick={handlePrev}
                  className="w-[52px] h-[52px] rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-900 hover:border-[#C19B54] hover:text-[#C19B54] transition-all duration-300 cursor-pointer"
                  aria-label="Previous posts"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-[52px] h-[52px] rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-900 hover:border-[#C19B54] hover:text-[#C19B54] transition-all duration-300 cursor-pointer"
                  aria-label="Next posts"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Blog Posts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {displayedPosts.map((post) => {
            const [day, month] = post.date.split(" ");
            return (
              <div
                key={post.id}
                className="group flex flex-col sm:flex-row items-center gap-6 bg-white border border-gray-200 hover:border-[#C19B54] rounded-2xl p-4 shadow-sm transition-all duration-300"
              >
                {/* Image */}
                <div className="relative w-full sm:w-[254px] h-[240px] shrink-0 rounded-2xl overflow-hidden shadow-md">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/30" />

                  {/* Date box */}
                  <div className="absolute top-4 left-4 w-[76px] h-[94px] rounded-xl bg-[#f0e8d5]/95 flex flex-col items-center justify-center">
                    <span className="text-[32px] font-serif leading-none text-[#C19B54]">{day}</span>
                    <span className="mt-1 text-sm font-bold tracking-wider text-gray-900">{month}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 w-full">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="border border-[#C19B54] bg-[#f0e8d5] text-[#C19B54] text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                    <p className="text-[13px] text-gray-500 font-medium">
                      By{" "}
                      <span className="text-gray-900">
                        {post.author.replace(/^By\s+/, "")}
                      </span>
                    </p>
                  </div>

                  <h3 className="text-xl md:text-2xl font-serif text-gray-900 leading-snug mb-5 line-clamp-3 group-hover:text-[#C19B54] transition-colors duration-300">
                    {post.title}
                  </h3>

                  <a
                    href="#"
                    className="inline-flex items-center gap-3 text-gray-900 font-bold text-sm hover:text-[#C19B54] transition-colors"
                  >
                    Read More
                    <span className="w-8 h-8 rounded-full bg-[#C19B54] text-white flex items-center justify-center group-hover:bg-gray-900 transition-colors duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}