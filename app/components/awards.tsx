"use client";
import { motion } from "framer-motion";
import { Award, Trophy, Medal, Star, Building2, ThumbsUp } from "lucide-react";

// NOTE: Placeholder content. Replace titles, orgs and years with your real awards.
const awards = [
  {
    id: 1,
    icon: Trophy,
    year: "2025",
    title: "Best Real Estate Consultancy",
    org: "Award Organization Name",
  },
  {
    id: 2,
    icon: Award,
    year: "2024",
    title: "Excellence in Customer Service",
    org: "Award Organization Name",
  },
  {
    id: 3,
    icon: Medal,
    year: "2024",
    title: "Trusted Property Advisor",
    org: "Award Organization Name",
  },
  {
    id: 4,
    icon: Building2,
    year: "2023",
    title: "Top Channel Partner Pune",
    org: "Award Organization Name",
  },
  {
    id: 5,
    icon: Star,
    year: "2023",
    title: "Client Choice Award",
    org: "Award Organization Name",
  },
  {
    id: 6,
    icon: ThumbsUp,
    year: "2022",
    title: "Rising Real Estate Brand",
    org: "Award Organization Name",
  },
];

export default function AwardsSection() {
  return (
    <section className="py-16 md:py-24 bg-[#FAF6F0] text-zinc-900 py-24 px-6 sm:px-12 lg:px-20 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="text-sm font-semibold tracking-[0.2em] text-[#C19B54] uppercase">
              Recognition
            </div>
            <h2 className="mt-4 text-[32px] md:text-5xl font-serif leading-snug text-gray-900">
              Our Awards and <span className="text-[#C19B54]">Achievements.</span>
            </h2>
          </div>
          <p className="text-[13px] md:text-[14px] text-gray-500 leading-relaxed font-medium max-w-[360px]">
            Recognition that reflects our commitment to transparent guidance and
            client satisfaction across every property we handle.
          </p>
        </div>

        {/* Awards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {awards.map((award, index) => {
            const Icon = award.icon;
            return (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: (index % 3) * 0.15 }}
                className="group bg-white border border-gray-200 hover:border-[#C19B54] rounded-2xl p-6 shadow-sm transition-all duration-300"
              >
                <div className="flex items-start justify-between">
                  <div className="w-14 h-14 rounded-full bg-[#f0e8d5] flex items-center justify-center text-[#C19B54] group-hover:bg-[#C19B54] group-hover:text-white transition-colors duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="border border-[#C19B54] bg-[#f0e8d5] text-[#C19B54] text-xs font-bold tracking-wide px-3 py-1 rounded-full">
                    {award.year}
                  </span>
                </div>

                <h3 className="mt-6 text-xl md:text-2xl font-serif text-gray-900 leading-snug group-hover:text-[#C19B54] transition-colors duration-300">
                  {award.title}
                </h3>

                <div className="mt-4 pl-5 border-l-2 md:border-l-[3px] border-[#C19B54]">
                  <p className="text-[13px] md:text-[14px] text-gray-500 leading-relaxed font-medium">
                    {award.org}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}