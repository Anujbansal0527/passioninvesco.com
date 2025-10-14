"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FaChevronDown, FaSearch, FaTimes } from "react-icons/fa";
import Image from "next/image";
import styles from "./Navbar.module.css";
import { toolsdata } from "@/data/commanData";
import { motion, AnimatePresence } from "framer-motion";
import useLogoSrc from "@/hooks/useLogoSrc";
import axios from "axios";
import CryptoJS from "crypto-js";

const Navbar = ({ services }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const logoSrc = useLogoSrc();
  const [showServices, setShowServices] = useState(false);
  const [showTools, setShowTools] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const SECRET_KEY = process.env.NEXT_PUBLIC_SECRET_KEY;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleServices = () => setShowServices((prev) => !prev);
  const toggleTools = () => setShowTools((prev) => !prev);

  // Fetch dynamic data
  const fetchSearchResults = async (q) => {
    if (!q) {
      setResults([]);
      return;
    }
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_DATA_API}/api/all-scheme-portfolio?apikey=${process.env.NEXT_PUBLIC_API_KEY}`
      );

      if (response.status === 200) {
        const data = response.data.data || [];
        const filteredResults = data.filter((item) =>
          item.funddes.toLowerCase().includes(q.toLowerCase())
        );
        setResults(filteredResults);
      }
    } catch (error) {
      console.error("Error fetching search results:", error);
      setResults([]);
    }
  };

  const handleSearchChange = (e) => {
    const q = e.target.value;
    setQuery(q);
    fetchSearchResults(q);
  };

  const handleSelectScheme = (item) => {
    const dataToStore = { pcode: item.pcode, timestamp: Date.now() };

    const encrypted = CryptoJS.AES.encrypt(
      JSON.stringify(dataToStore),
      SECRET_KEY
    ).toString();

    localStorage.setItem("encryptedFundData", encrypted);

    // reset
    setQuery("");
    setResults([]);
    setIsSearchOpen(false);

    window.location.href = "/performance/single-fund";
  };

  return (
    <nav className={`${styles.rvNav}`}>
      <div className="container">
        <div className={`${styles.rvhFlex}`}>
          {/* Logo */}
          <Link className={`${styles.sitelogo}`} href="/">
            <Image src={logoSrc} alt="Logo" width={1200} height={100} />
          </Link>

          {/* Menu */}
          <div className={`${styles.mainMenu}`} id="navbar-dropdown">
            <div className={`${styles.navMenuWrapper}`}>
              <ul>
                {!isSearchOpen && (
                  <>
                    <li>
                      <Link href="/">Home</Link>
                    </li>
                    <li>
                      <Link href="/about-us">About Us</Link>
                    </li>
                    <li>
                      <Link href="#">
                        Services <FaChevronDown />
                      </Link>
                      <ul>
                        {services?.map((servicesditems, index) => {
                          const slugUrl = servicesditems.name
                            .toLowerCase()
                            .replace(/\s+/g, "-")
                            .replace(/[^\w-]/g, "");

                          return (
                            <li key={index}>
                              <Link href={`/services/${slugUrl}`}>
                                {servicesditems?.name}
                              </Link>
                            </li>
                          );
                        })}

                      </ul>
                    </li>
                    <li>
                      <Link href="#">
                        Tools <FaChevronDown />
                      </Link>
                      <ul>
                        {toolsdata?.map((toolsitems, index) => (
                          <li key={index}>
                            <Link href={`${toolsitems?.link}`}>
                              {toolsitems?.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                    <li>
                      {/* <Link href="/calculators">Calculators</Link> */}
                    </li>
                    <li>
                      <Link href="/contact-us">Contact us</Link>
                    </li>
                  </>
                )}

                {/* 🔍 Search */}
                <div className="relative search-container">
                  <motion.div
                    animate={{ width: isSearchOpen ? 250 : 40 }}
                    transition={{ duration: 0.3 }}
                    className="bg-[var(--rv-primary)] flex items-center rounded-full shadow-lg overflow-hidden"
                  >
                    {isSearchOpen && (
                      <input
                        type="text"
                        placeholder="Search fund..."
                        value={query}
                        onChange={handleSearchChange}
                        autoFocus
                        className="flex-1 px-3 py-2 bg-transparent outline-none text-black text-sm placeholder:text-gray-600"
                      />
                    )}
                    <button
                      className="px-3 py-3 text-black"
                      onClick={() => {
                        if (isSearchOpen) {
                          setIsSearchOpen(false);
                          setQuery("");
                          setResults([]);
                        } else {
                          setIsSearchOpen(true);
                        }
                      }}
                    >
                      {isSearchOpen ? <FaTimes /> : <FaSearch />}
                    </button>
                  </motion.div>

                  {/* Results Dropdown */}
                  <AnimatePresence>
                    {isSearchOpen && query && results.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 top-full mt-1 w-full max-h-48 overflow-y-auto bg-white text-black shadow-lg z-50 rounded-md"
                      >
                        {results.map((item, index) => (
                          <div
                            key={index}
                            className="px-4 py-2 text-sm text-left cursor-pointer hover:bg-gray-100"
                            onClick={() => handleSelectScheme(item)}
                          >
                            {item.funddes}
                          </div>
                        ))}
                      </motion.div>
                    )}

                    {/* No results */}
                    {isSearchOpen && query && results.length === 0 && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute right-0 top-full mt-1 w-full bg-white text-black shadow-lg z-50 rounded-md px-4 py-2 text-sm"
                      >
                        No results found
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Login Button */}
                <div className="pl-4">
                  <Link href="/login" className="btn btn-primary">
                    <span>Login</span>
                  </Link>
                </div>
              </ul>
            </div>

            {/* Mobile Button */}
            <div className={`${styles.rvmmBtn}`}>
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="btn btn-primary"
              >
                <span>
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div
            className={`${styles.rvmobilemenu} ${isMobileMenuOpen ? styles.mobileActive : ""
              }`}
          >
            <div className={`${styles.rvmobilemenuheader}`}>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <svg
                  className="w-6 h-6 text-[var(--rv-third)]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <nav className={`${styles.rvmmhnav}`}>
              <ul>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/about-us">About Us</Link>
                </li>

                <li onClick={toggleServices}>
                  Services <FaChevronDown />
                </li>
                {showServices && (
                  <ul>
                    {services?.map((servicesditems, index) => {
                      const slugUrl = servicesditems.name
                        .toLowerCase()
                        .replace(/\s+/g, "-")
                        .replace(/[^\w-]/g, "");

                      return (
                        <li key={index}>
                          <Link href={`/services/${slugUrl}`}>
                            {servicesditems?.name}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}

                <li onClick={toggleTools}>
                  Tools <FaChevronDown />
                </li>
                {showTools && (
                  <ul>
                    {toolsdata?.map((toolsitems, index) => (
                      <li key={index}>
                        <Link href={`${toolsitems?.link}`}>
                          {toolsitems?.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}

                <li>
                  <Link href="/blogs">Blogs</Link>
                </li>
                <li>
                  <Link href="/contact-us">Contact Us</Link>
                </li>
                <li>
                  <Link href="/login">Login</Link>
                </li>

                {/* Mobile Search */}
                <li>
                  <div className="mt-4">
                    <div className="bg-white flex items-center rounded-full overflow-hidden shadow-md">
                      <input
                        type="text"
                        placeholder="Search fund..."
                        value={query}
                        onChange={handleSearchChange}
                        className="flex-1 px-3 py-2 outline-none text-black text-sm"
                      />
                      <button
                        className="px-3 text-black"
                        onClick={() => setQuery("")}
                        aria-label="Clear search"
                      >
                        {query ? <FaTimes /> : <FaSearch />}
                      </button>
                    </div>

                    {query && results.length > 0 && (
                      <div className="mt-2 bg-white text-black rounded-md shadow-md max-h-40 overflow-y-auto">
                        {results.map((item, index) => (
                          <div
                            key={index}
                            className="px-4 py-2 text-sm cursor-pointer hover:bg-gray-100"
                            onClick={() => handleSelectScheme(item)}
                          >
                            {item.funddes}
                          </div>
                        ))}
                      </div>
                    )}

                    {query && results.length === 0 && (
                      <p className="text-sm text-gray-400 mt-2">
                        No results
                      </p>
                    )}
                  </div>
                </li>
              </ul>
            </nav>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
