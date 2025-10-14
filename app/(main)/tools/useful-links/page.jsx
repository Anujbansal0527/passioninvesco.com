"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Banner from "@/components/section-banner/banner";
import RvBreadcrumbs from "@/components/landing/page-breadcrumbs/rvbreadcrumbs";

const UsefulLinksPage = () => {
  const [usefulLink, setUsefulLink] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLinks = async () => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_DATA_API}/api/open-apis/useful-links?apikey=${process.env.NEXT_PUBLIC_API_KEY}`
      );
      if (res.ok) {
        const data = await res.json();
        setUsefulLink(data);
      }
    } catch (error) {
      console.error("Error fetching useful links:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  return (
    <div>
      {/* Page Breadcrumb */}
      <RvBreadcrumbs maintitle="Useful Links" />

      {/* Main Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-screen-xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10 text-[var(--rv-primary)]">
            Explore Useful Financial Links
          </h2>

          {loading ? (
            <div className="text-center text-gray-500 text-lg py-10">
              Loading links...
            </div>
          ) : usefulLink.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {usefulLink.map((link, index) => (
                <a
                  href={link.link}
                  key={index}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-lg transition duration-300 flex flex-col items-center justify-center text-center p-6 hover:bg-[var(--rv-primary)] hover:text-white"
                >
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[var(--rv-secondary)] text-white group-hover:bg-white group-hover:text-[var(--rv-primary)] transition">
                      <span className="text-2xl font-bold">
                        {link.title?.charAt(0)}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold">{link.title}</h3>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-500 text-lg py-10">
              No links found at the moment.
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default UsefulLinksPage;
