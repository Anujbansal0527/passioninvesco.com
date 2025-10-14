import { InputForm } from "@/components/contact-form/contactForm";
import Link from "next/link";
import RvBreadcrumbs from "@/components/landing/page-breadcrumbs/rvbreadcrumbs";
import SectionHeading from "@/components/landing/section-heading/sectionheading";
import styles from "./contact.module.css";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPinned,
  PhoneIcon,
  Twitter,
  Youtube,
} from "lucide-react";
import { getServiceData, getSiteData, getSocialMedia } from "@/lib/functions";

export default async function ContactUs() {
  const siteData = await getSiteData();
  const services = await getServiceData();
  const socialMedia = await getSocialMedia();

// Map icon components to titles
  const iconMap = {
    Facebook: Facebook,
    Instagram: Instagram,
    Twitter: Twitter,
    Linkedin: Linkedin,
    Youtube: Youtube,
  };

  return (
    <section className="bg-gray-50">
      {/* Breadcrumb */}
      <div className="">
        <RvBreadcrumbs maintitle="Contact Us" />
      </div>
      <div className="section">
        <div className="max-w-screen-xl mx-auto px-4 md:px-0">
          {/* Main Contact Section */}
          <div className={`${styles.contactFormSection} `}>
            <div className="flex flex-wrap mb-20">
              {/* Left Column: Form */}
              <div className="w-full lg:w-1/2 px-4 mb-8 lg:mb-0">
                <SectionHeading
                  title="Get in Touch"
                  secondPart="with Us"
                  paragraph="Have questions or need assistance? Reach out to us today! We're here to provide expert solutions and friendly support."
                />
                <div className="shadow-lg p-6 rounded-xl mt-4">
                  <InputForm siteData={siteData} services={services} />
                </div>
              </div>

              {/* Right Column: Info Cards */}
              <div className="w-full lg:w-1/2 px-4">
                <div className={`${styles.contactInfoRow} flex flex-col gap-6`}>
                  {/* Phone */}
                  <div className={`${styles.contactInfoItem} `}>
                    <Link href={`tel:${siteData?.mobile}`}>
                      <div className={`${styles.contactInfoCard} h-full`}>
                        <div
                          className={`${styles.contactInfoBody} flex flex-row p-4`}
                        >
                          <div className={`${styles.Icon} `}>
                            <PhoneIcon size={28} />
                          </div>
                          <div className={`${styles.contactInfoContent}`}>
                            <h5>Call us anytime!</h5>
                            <p>{siteData?.mobile}</p>
                            <p>{siteData?.mobile2}</p>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>

                  {/* Email */}
                  <div className={`${styles.contactInfoItem} `}>
                    <Link href={`mailto:${siteData?.email}`}>
                      <div className={`${styles.contactInfoCard} h-full`}>
                        <div
                          className={`${styles.contactInfoBody} flex flex-row p-4`}
                        >
                          <div className={`${styles.Icon} `}>
                            <Mail size={28} />
                          </div>
                          <div className={`${styles.contactInfoContent}`}>
                            <h5>Send us e-mail</h5>
                            <p>{siteData?.email}</p>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>

                  {/* Address */}
                  <div className={`${styles.contactInfoItem} `}>
                    <Link href={siteData?.mapurl}>
                      <div className={`${styles.contactInfoCard} h-full`}>
                        <div
                          className={`${styles.contactInfoBody} flex flex-row  p-4`}
                        >
                          <div className={`${styles.Icon} `}>
                            <MapPinned size={28} />
                          </div>
                          <div className={`${styles.contactInfoContent}`}>
                            <h5>Finance office address</h5>
                            <p>{siteData?.address}</p>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>

                  {/* Socials */}
<div className="w-full mt-6 flex flex-wrap items-center gap-4">
      <h6 className="w-full text-sm font-semibold">Follow us:</h6>
      {socialMedia
        .filter((item) => item.title && !item.isHidden)
        .map((item, idx) => {
          const IconComponent = iconMap[item.title];
          if (!IconComponent) return null; // skip if icon not found
          return (
            <a
              key={idx}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow hover:bg-gray-100 transition"
            >
              <IconComponent size={18} className="text-[var(--rv-primary)]" />
            </a>
          );
        })}
    </div>
                </div>
              </div>
            </div>
          </div>

          {/* Google Map */}
          <div className="container mx-auto px-4 mt-12">
            <div className={`${styles.googleMap} rounded-xl overflow-hidden`}>
              <iframe
                src={siteData?.iframe}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-96 md:h-[60vh] border-0"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
