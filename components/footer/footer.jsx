"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { footerData } from "@/data/footer";
import Image from "next/image";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
  FaYoutube,
  FaChevronRight,
  IoCall,
  IoLocationSharp,
  IoMail,
} from "react-icons/fa6";
import styles from "./Footer.module.css";
import useLogoSrc from "@/hooks/useLogoSrc";

const Footer = ({ services, siteData, socialMedia, arnData }) => {
  const logoSrc = useLogoSrc();
  const iconMap = {
    Facebook: <FaFacebookF className="text-[var(--rv-primary)]" />,
    Instagram: <FaInstagram className="text-[var(--rv-primary)]" />,
    Linkedin: <FaLinkedin className="text-[var(--rv-primary)]" />,
    Youtube: <FaYoutube className="text-[var(--rv-primary)]" />,
    Twitter: <FaXTwitter className="text-[var(--rv-primary)]" />,
  };
  const quicklinks = [
    {
      title: "About Us",
      link: "/about-us",
    },
    {
      title: "Contact Us",
      link: "/contact-us",
    },
    {
      title: "Blogs",
      link: "/blogs",
    },
    {
      title: "Financial Calculator",
      link: "/tools/calculators",
    },
    {
      title: "Financial Health",
      link: "/tools/financial-health",
    },
    {
      title: "Privacy Policy",
      link: "/footer-page/privacy-policy",
    },
    {
      title: "Commission Disclosures",
      link: "/footer-page/commission-disclosures",
    },
  ];
  const amfisabilinks = [
    {
      title: "Risk Factors ",
      link: "/footer-page/risk-factors",
    },
    {
      title: "Terms & Conditions ",
      link: "/footer-page/terms-conditions",
    },
    {
      title: "SID/SAI/KIM ",
      link: "https://www.sebi.gov.in/filings/mutual-funds.html",
      target: "_black",
    },
    {
      title: "Code of Conduct ",
      link: "/images/AMFI_Code-of-Conduct.pdf",
      target: "_black",
    },
    {
      title: "Investor Grievance Redressal ",
      link: "/footer-page/investor-grievance-redressal",
    },
    {
      title: "Important links",
      link: "/footer-page/important-links",
    },
    {
      title: "SEBI Circulars ",
      link:
        "https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListingAll=yes&search=Mutual+Funds",
      target: "_black",
    },
  ];
  const [usefulLink, setUsefulLink] = useState([]);

  const fetchLinks = async () => {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_DATA_API}/api/open-apis/useful-links?apikey=${process.env.NEXT_PUBLIC_API_KEY}`
    );
    if (res.ok) {
      const data = await res.json();
      setUsefulLink(data);
    }
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  return (
    <footer className={styles.mainFooter}>
      <div className="max-w-screen-xl mx-auto px-4 md:px-0">
        {/* Top Row */}
        <div className={`${styles.rvmfRow} flex flex-wrap -mx-3`}>
          {/* Column 1: Newsletter */}
          <div className={`${styles.rvmfCol} w-full md:w-1/3 px-3`}>
            <div className={styles.footerNewsletterBox}>
              <Image src={logoSrc} alt="logo" width={200} height={150} />
              <p>
                {siteData.description}
              </p>

              {/* Newsletter Form */}
              {/* <div className={styles.newsletterForm}>
                <form id="newsletterForm" action="#" method="POST">
                  <div className={styles.formGroup}>
                    <div className={`${styles.rvformGroup} rvformGroup`}>
                      <input
                        type="email"
                        name="email"
                        className={`${styles.rvformControl} rvformControl`}
                        id="mail"
                        placeholder="Enter Your Email"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className={`${styles.newsletterBtn} btn btn-primary`}
                    >
                      <span>
                        <FaChevronRight />
                      </span>
                    </button>
                  </div>
                </form>
              </div> */}

              {/* Social Media Icons */}
              <div className={styles.socialMediaicone}>
                <ul className="flex gap-3 mt-4">
                  {socialMedia
                    .filter((link) => !link.isHidden)
                    .map((link, index) => (
                      <li key={index} className={styles.followIcon}>
                        <Link target="_blank" href={link?.url}>
                          {iconMap[link?.title] || <FaXTwitter />}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div
            className={`${styles.rvmfCol} w-full sm:w-1/3 px-3 mt-6 sm:mt-0`}
          >
            <div className={styles.footerLinks}>
              <h5>
                <span className="haddingline">Quick Links</span>
              </h5>
              <ul className="mt-3 space-y-2">
                {quicklinks?.map((sub, index) => (
                  <li key={index}>
                    <Link href={sub?.link}>{sub?.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: Services */}
          <div
            className={`${styles.rvmfCol} w-full sm:w-1/3 px-3 mt-6 sm:mt-0`}
          >
            <div className={styles.footerLinks}>
              <h5>
                <span className="haddingline">Services</span>
              </h5>
              <ul className="mt-3 space-y-2">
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
            </div>
          </div>
        </div>

        {/* Footer CTA / AMFI Info */}
        <div className="mt-8">
          <div className={styles.footerCtaBox}>
            <div className={styles.footersabiLink}>
              <p>
                <span> AMFI Registered Mutual Fund Distributor </span>
                {arnData?.map((item, index) => {
                  const euin = item.euins?.[0]; // har ARN ka pehla EUIN
                  const regDate = euin?.registrationDate
                    ? new Date(euin.registrationDate)
                        .toLocaleDateString("en-GB")
                        .replace(/\//g, "-")
                    : null;
                  const expDate = euin?.expiryDate
                    ? new Date(euin.expiryDate)
                        .toLocaleDateString("en-GB")
                        .replace(/\//g, "-")
                    : null;

                  return (
                    <span key={index}>
                      | ARN : {item.arn || "0"}
                      <span> || EUIN</span> - {euin?.euin || "0"}{" "}
                      {regDate && expDate && regDate !== expDate
                        ? ` Current Validity: ${regDate} TO ${expDate} `
                        : ""}
                    </span>
                  );
                })}
              </p>

              <ul className="flex flex-wrap gap-3 mt-2">
                {amfisabilinks?.map((sub, index) => (
                  <li key={index}>
                    <Link
                      href={sub?.link}
                      target={sub?.target ? sub?.target : "_self"}
                    >
                      {sub?.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.footerCtasabidic}>
              <p>
                {siteData?.websiteName} is an AMFI Registered Mutual Fund
                Distributor.
              </p>
              <p>
                Disclaimer: Mutual Fund investments are subject to market risks,
                read all scheme related documents carefully. The NAVs of the
                schemes may go up or down depending on the factors affecting the
                securities market.
              </p>
              <p>
                {siteData?.websiteName} makes no warranties or representations,
                express or implied, on products offered. Terms and conditions of
                the website are applicable.
              </p>
            </div>

            <div className={styles.footerLogo + " flex gap-4 mt-4"}>
              <Image
                src="/images/amfi.webp"
                width={80}
                height={80}
                alt="amfi"
                className="rounded"
              />
              <p className="text-white">
                {arnData?.map((item, index) => {
                  const euin = item.euins?.[0]; // take the first EUIN
                  return (
                    <span key={index}>
                      <p>
                        {" ARN: "} {item.arn || "0"}
                      </p>
                      <p>
                        {"  EUIN: "} {euin?.euin || "0"}
                      </p>
                    </span>
                  );
                })}
              </p>

              <Image
                src="/images/mutualfund.webp"
                width={200}
                height={80}
                alt="amfi"
                className="rounded"
              />
            </div>
          </div>
        </div>

        {/* Footer Copyright */}
        <div className={styles.footerCopyright + " mt-6"}>
          <div className={styles.footerCopyrightText}>
            <p>
              {new Date().getFullYear()} © <b>{siteData?.websiteName}</b>. All
              rights reserved.
            </p>
            <p>
              <Link
                target="_blank"
                href="https://www.redvisiontechnologies.com/"
              >
                Designed & Developed by REDVision Global Technologies
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
