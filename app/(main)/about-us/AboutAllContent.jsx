"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
import SectionHeading from "@/components/landing/section-heading/sectionheading";
import styles from "./about.module.css";
import RvBreadcrumbs from "@/components/landing/page-breadcrumbs/rvbreadcrumbs";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

const AboutAllContent = ({ partners, team, missionvision, about }) => {
  const [selectedMember, setSelectedMember] = useState(null);
  console.log(about);

const statsData = [
  { id: 1, value: "₹100 Cr+", label: "AUM Managed" },
  { id: 2, value: "3,500+", label: "Clients Served" },
  { id: 3, value: "10+", label: "Years of Expertise" },
  { id: 4, value: "SEBI & AMFI", label: "Compliant" },
];


const featureItems = [
  {
    id: 1,
    title: "10+ Years of Experience",
    desc:
      "Over a decade of expertise in mutual funds, equities, insurance, and portfolio management.",
  },
  {
    id: 2,
    title: "Client-Centric Approach",
    desc: "Focused on understanding client goals and providing tailored financial solutions.",
  },
  {
    id: 3,
    title: "Trusted Leadership",
    desc: "Led by Manoj Singla, ensuring transparency, integrity, and strategic guidance.",
  },
  {
    id: 4,
    title: "Comprehensive Investment Solutions",
    desc: "From Mutual Funds to Bonds and Insurance, we manage diversified portfolios for safe growth.",
  },
];


  return (
    <div>
      {/* Breadcrumb */}
      <div className="">
        <RvBreadcrumbs maintitle="about us" />
      </div>

      {/* About Section 1 */}
      <section className="section">
        <div className={`${styles.aboutSection}`}>
          <div className="max-w-screen-xl mx-auto px-4 md:px-0">
            <div
              className={`${styles.container} flex flex-col md:flex-row gap-8`}
            >
              {/* Image */}
              <div className={styles.imageWrapper}>
                <Image
                  src={about[0]?.image?.url}
                  alt="About us"
                  width={500}
                  height={400}
                  className={styles.image}
                />
              </div>

              {/* Content */}
              <div className={styles.contentWrapper}>
                <SectionHeading
                  smalltitle={about[0]?.title || "About Us"}
                  title="Driven by knowledge, "
                  secondPart="Built on Trust"
                  paragraph={
                    about[0]?.description ||
                    `Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis ex ea commodo consequat.`
                  }
                />

                <div className={styles.featureGrid}>
                  {featureItems.map((item) => (
                    <div key={item.id}>
                      <h5>{item.title}</h5>
                      <p>{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats */}
            <div
              className={`${styles.stats} grid grid-cols-2 md:grid-cols-4 gap-6 mt-8`}
            >
              {statsData.map((stat) => (
                <div key={stat.id} className={styles.card}>
                  <h3>{stat.value}</h3>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section 2: Why Choose Us */}
      <section className={`${styles.aboutSection} section`}>
        <div className="max-w-screen-xl mx-auto px-4 md:px-0">
          <div
            className={`${styles.container} flex flex-col md:flex-row gap-8`}
          >
            {/* Content */}
            <div className={styles.contentWrapper}>
              <SectionHeading
                smalltitle="Why Choose Us"
                maintitle="Your Partner in Smarter"
                title="Financial Decisions"
                // paragraph="Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat."
              />
              <div className={styles.featureGrid1}>
                <div className={styles.card}>
                  <Image
                    src="/images/about/mission.svg"
                    alt="mission"
                    width={100}
                    height={100}
                  />
                  <h5>Mission</h5>
                  <p>{missionvision.mission}</p>
                </div>
                <div className={styles.card}>
                  <Image
                    src="/images/about/vision.svg"
                    alt="vision"
                    width={100}
                    height={100}
                  />
                  <h5>Vision</h5>
                  <p>{missionvision.vision}</p>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className={styles.imageWrapper}>
              <Image
                src="/images/about/about.png"
                alt="About us"
                width={500}
                height={400}
                className={styles.image}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className={`${styles.aboutSection} section`}>
        <div className="max-w-screen-xl mx-auto px-4 md:px-0">
          <div className={styles.teamSection}>
            <div className="text-center mb-8">
              <SectionHeading
                smalltitle="Our Team"
                maintitle="The Minds"
                title="That Make It Happen"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {team.map((member, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedMember(member)}
                  className={`${styles.memberCard} overflow-hidden grid grid-cols-1 md:grid-cols-2 rounded-xl gap-5 cursor-pointer`}
                >
                  {/* Image */}
                  <div className="w-full h-80 rounded-xl overflow-hidden">
                    <Image
                      src={member.image.url}
                      alt={member.name}
                      width={300}
                      height={200}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex flex-col gap-2 p-5">
                    <p
                      className="line-clamp-6"
                      dangerouslySetInnerHTML={{ __html: member.description }}
                    ></p>
                    <h5 className={styles.memberName}>{member.name}</h5>
                    <p className={styles.link}>{member.designation}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Partners Section */}
            <div className="mt-12">
              <div className="text-center mb-6">
                <SectionHeading
                  smalltitle="Our Partners"
                  maintitle="Trusted by leading"
                  title="Product Partners"
                  // paragraph="Lorem ipsum dolor sit amet, consectetur adipiscing elit..."
                />
              </div>

              {partners?.length > 0 && (
                <Swiper
                  modules={[Autoplay]}
                  spaceBetween={20}
                  loop
                  autoplay={{ delay: 2000, disableOnInteraction: false }}
                  breakpoints={{
                    320: { slidesPerView: 2 },
                    640: { slidesPerView: 3 },
                    1024: { slidesPerView: 5 },
                  }}
                  className="w-full"
                >
                  {partners.map((logo, i) => (
                    <SwiperSlide key={logo._id || i}>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <Link
                          href={logo.logourl || "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <div className="w-full h-24 border flex items-center justify-center">
                            <img
                              width={100}
                              height={100}
                              src={`${process.env.NEXT_PUBLIC_DATA_API}${logo.logo}`}
                              alt={logo.logoname}
                              className="object-contain h-full w-full"
                            />
                          </div>
                        </Link>
                      </motion.div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Team Modal */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMember(null)}
          >
            <motion.div
              className="bg-white rounded-xl p-6 max-w-lg w-full relative"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
                onClick={() => setSelectedMember(null)}
              >
                ✕
              </button>
              <div className="flex flex-col items-center">
                <div className="w-40 h-40 relative mb-4 border rounded-full overflow-hidden">
                  <Image
                    src={selectedMember.image.url}
                    alt={selectedMember.name}
                    width={160}
                    height={160}
                    className="object-cover"
                  />
                </div>
                <h3 className="text-2xl font-bold">{selectedMember.name}</h3>
                <p className="text-gray-600 mb-2">
                  {selectedMember.designation}
                </p>
                <p className="text-gray-600 mb-2">
                  Experience: {selectedMember.experience} years
                </p>
                <div
                  className="text-gray-700 mt-4"
                  dangerouslySetInnerHTML={{
                    __html: selectedMember.description,
                  }}
                ></div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AboutAllContent;
