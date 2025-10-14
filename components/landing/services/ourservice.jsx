"use client";
import styles from "./ourservice.module.css";
import Link from "next/link";
import SectionHeading from "@/components/landing/section-heading/sectionheading";
import { FaArrowRightLong } from "react-icons/fa6";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import "@/lib/ScrollSmoother";
import Image from "next/image";
export default function OurServices({ services }) {
  return (
    <div className={`${styles.ourServices} ourServices-section section `}>
      <div class="max-w-screen-xl mx-auto px-4 md:px-0 ">
        <div className={styles.ourServiceContent}>
          <SectionHeading
            smalltitle="Services"
            title="Financial Solutions"
            secondPart="Designed for You"
            paragraph="At Passion Invesco, we simplify investing and wealth management. Whether you’re starting your financial journey or looking to grow your portfolio, our expert guidance helps you plan, invest, and achieve your long-term financial goals with confidence."
          />
        </div>
      </div>
      <div className={`${styles.ourServiceList} mt-5`}>
        <div className={`${styles.ourServiceCard}`}>
          <div className="max-w-screen-xl mx-auto px-4 md:px-0 ">
            <Swiper
              spaceBetween={0}
              centeredSlides={false}
              centerInsufficientSlides={true}
              loop={true}
              autoplay={{
                delay: 2000,
                disableOnInteraction: false,
              }}
              modules={[Autoplay]}
              breakpoints={{
                0: {
                  slidesPerView: 1,
                },
                768: {
                  slidesPerView: 2,
                },
                1024: {
                  slidesPerView: 3,
                },
              }}
            >
              {services?.map((item, index) => (
                <SwiperSlide key={index}>
                  {(() => {
                    const slugUrl = item.name
                      .toLowerCase()
                      .replace(/\s+/g, "-")
                      .replace(/[^\w-]/g, "");

                    return (
                      <Link
                        href={`/services/${slugUrl}`}
                        key={index}
                        className={styles.serviceItemLink}
                      >
                        <div className={styles.serviceItem}>
                          <div className={styles.serviceContentBox}>
                            <div className={styles.iconBox}>
                              <img
                                src={`${process.env.NEXT_PUBLIC_DATA_API}/${item?.icon?.url}`}
                                alt={item?.name}
                                className="h-16 w-16 cover invert"
                              />
                            </div>
                            <div className={styles.serviceItemContent}>
                              <h5 className="pt-2 pb-2">{item?.name}</h5>
                              <p
                                className="line-clamp-6"
                                dangerouslySetInnerHTML={{
                                  __html:
                                    item?.description?.slice(0, 150) + "...",
                                }}
                              ></p>
                              <span className={styles.btnreadmore}>
                                Read more{" "}
                                <span>
                                  <FaArrowRightLong />
                                </span>
                              </span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    );
                  })()}
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
}
