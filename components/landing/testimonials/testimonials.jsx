"use client";
import * as React from "react";
import { useState, useEffect } from "react";
import styles from "./testimonials.module.css";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
import SectionHeading from "@/components/landing/section-heading/sectionheading";

const Testimonials = ({testimonials}) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);

  function createMarkup(post) {
    return { __html: post };
  }

  return (
    <div className={`${styles.ourtestimonial} section`}>
      <div className="max-w-screen-xl mx-auto px-4 md:px-0">
        {/* Row replaced */}
        <div
          className={`${styles.ourtestimonialRow} flex flex-row`}
        >
          {/* Left Content */}
          <div className={`${styles.ourtestimonialCol} w-full md:w-1/2 px-3`}>
            <div className={styles.testimonialcontent}>
<SectionHeading
  smalltitle="Testimonials"
  title="Success Stories"
  secondPart="That Inspire"
  paragraph="Discover how our clients started small and achieved big. Their journeys show that with the right guidance and plan, anyone can grow their wealth steadily over time."
/>

              <Image
                src="/images/ourtestimonial.webp"
                alt="logo"
                width={600}
                height={600}
                className="mt-4"
              />
            </div>
          </div>

          {/* Right Slider */}
          <div className={`${styles.ourtestimonialCol2} w-full md:w-1/2 px-3`}>
            <div className={styles.testimonialsliderbox}>
              <div className={styles.testimonialslider}>
                <Swiper
                  spaceBetween={30}
                  slidesPerView={1}
                  autoplay={{
                    delay: 2000,
                    disableOnInteraction: false,
                  }}
                  modules={[Autoplay]}
                  loop={true}
                >
                  <div className="swiper-wrapper" data-cursor-text="Drag">
                    {testimonials?.map((testimonial, index) => (
                      <SwiperSlide key={index}>
                        <div className={styles.testimonialitembox}>
                          <div className={styles.authorimage}>
                            <Image
                              src={
                                testimonial.image?.url || "/images/dummy.webp"
                              }
                              alt={testimonial?.authorName}
                              width={120}
                              height={120}
                            />
                          </div>
                          <div className={styles.authorcontent}>
                            <h6>
                              {testimonial?.author} /{" "}
                              <span>{testimonial?.designation}</span>
                            </h6>
                          </div>
                          <div className={styles.authorinfo}>
                            <p>
                              <b>
                                How Rahul Built ₹15 Lakhs in 7 Years with
                                ₹3,000/month ?
                              </b>
                            </p>
                            <ul>
                              <li>
                                <b>Duration: </b> <span>7 Years</span>
                              </li>
                              <li>
                                <b>Invested: </b> <span>₹2.5 Lakhs</span>
                              </li>
                              <li>
                                <b>Grown to: </b> <span>₹15 Lakhs</span>
                              </li>
                              <li>
                                <b>Goal: </b> <span>Buying a home</span>
                              </li>
                            </ul>
                          </div>
                          <div className={styles.testimonialbody}>
                            <i
                              className="text-line"
                              style={{ "--textline": "3" }}
                              dangerouslySetInnerHTML={createMarkup(
                                testimonial?.content
                              )}
                            ></i>
                            <button
                              onClick={() => {
                                setSelectedTestimonial(testimonial);
                                setShowModal(true);
                              }}
                            >
                              Read More
                            </button>
                          </div>
                        </div>
                      </SwiperSlide>
                    ))}
                  </div>
                  <div className={styles.testimonialpagination}></div>
                </Swiper>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal for Full Testimonial */}
      {showModal && selectedTestimonial && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center px-4">
          <div className="bg-white max-w-lg w-full p-6 rounded-lg relative shadow-lg">
            <button
              className="absolute top-2 right-3 text-black text-2xl font-bold"
              onClick={() => setShowModal(false)}
            >
              ×
            </button>
            <h3 className="text-lg font-semibold mb-4">
              {selectedTestimonial?.author}
            </h3>
            <p
              dangerouslySetInnerHTML={createMarkup(
                selectedTestimonial?.content
              )}
            ></p>
          </div>
        </div>
      )}
    </div>
  );
};
export default Testimonials;
