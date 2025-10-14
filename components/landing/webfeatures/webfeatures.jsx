"use client";
import * as React from "react";
import styles from "./webfeatures.module.css";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { featuresdata } from "@/data/commanData";
import Image from "next/image";
import SectionHeading from "@/components/landing/section-heading/sectionheading";
import "swiper/css/pagination";

const Webfeatures = () => {
  const [direction, setDirection] = useState("horizontal");

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setDirection("horizontal");
      } else {
        setDirection("vertical");
      }
    };

    handleResize(); // run on mount
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className={`${styles.ourwebfeatures}  section `}>
      <div class="max-w-screen-xl mx-auto px-4 md:px-0 ">
        <div className={styles.webfeaturescontent}>
          <SectionHeading
            smalltitle="Features"
            maintitle="Features That make"
            title="Investing Easy"
            secondPart=""
            // paragraph='With over 1,250 satisfied clients, our finance and consulting services have earned praise for reliability, personalized guidance, and impactful results.'
          />
        </div>
        {/* Left Content */}

        {/* Right Slider */}
        <div className={styles.webfeaturessliderbox}>
          <div className={`${styles.webfeaturesslider} `}>
            <Swiper
              direction={direction}
              spaceBetween={10}
              loop={true}
              autoplay={{
                delay: 2000,
                disableOnInteraction: false,
              }}
              pagination={{ clickable: true }}
              modules={[Autoplay, Pagination]}
              slidesPerView={1}
              className="h-full"
            >
              <div className="swiper-wrapper" data-cursor-text="Drag">
                {featuresdata?.map((featuresitems, index) => (
                  <SwiperSlide key={index}>
                    <div className={`${styles.webfeaturesslideritems}`}>
                      {/* Row replaced */}
                      <div className="flex flex-wrap items-center justify-between">
                        {/* Left Column */}
                        <div className="w-full md:w-1/2 px-3">
                          <div className={`${styles.leftimage}`}>
                            <Image
                              src={featuresitems.leftimage}
                              alt={featuresitems.title}
                              width={800}
                              height={800}
                            />
                          </div>
                        </div>

                        {/* Right Column */}
                        <div className="w-full md:w-1/2 px-3">
                          <div className={`${styles.wfsicontent}`}>
                            <div className={`${styles.wfsiicones}`}>
                              <Image
                                src={featuresitems.icon}
                                alt={`icone-${featuresitems.title}`}
                                width={800}
                                height={800}
                              />
                            </div>
                            <h6>{featuresitems.title}</h6>
                            <p>{featuresitems.disc}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </div>
              <div className={styles.webfeaturespagination}></div>
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Webfeatures;
