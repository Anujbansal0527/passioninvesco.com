"use client";
import styles from "./herosection.module.css";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import "@/lib/ScrollSmoother";

export default function HeroSection({ siteData }) {
  return (
    <div className={`${styles.hero} section`}>
      <div className="max-w-screen-xl mx-auto px-4 md:px-0">
        <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-center justify-center my-20">
          <div className={styles.rvhrContent}>
            <div className={styles.heroContent}>
              <div className="">
                <h1 className={`${styles.textAnimeStyle}`}>
                  <span className={`${styles.h1had1}`}>Plan. </span>
                  <span className={`${styles.h1had2}`}>
                    Invest. <span className={`${styles.h1hadcol}`}>Grow</span>
                  </span>
                </h1>

                <p data-aos="fade-up" data-aos-anchor-placement="bottom">
  Helping you make smart investment decisions across Mutual Funds, Equities, Insurance, FDs, Bonds, and more. Our goal is to grow your wealth safely and achieve your long-term financial objectives with confidence.
</p>

                <ul>
                  <li>
                    <span>Define</span> Your Goals
                  </li>
                  <li>
                    <span>Strategize</span> Your Investments
                  </li>
                  <li>
                    <span>Achieve</span> Financial Growth
                  </li>
                </ul>
              </div>
              <div
                className={styles.heroContentBody}
                data-aos="fade-up"
                data-aos-anchor-placement="bottom"
              >
                <div className={styles.heroBtn}>
                  <Link href="/login" className="btn btn-primary">
                    <span>Start My Investment Journey</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.rvhrImage}>
            <div className={styles.heroImage}>
              <div className={styles.heroImg}>
                <Image
                  src="/images/background-right.png"
                  alt="Passion Invesco Hero"
                  width={800}
                  height={800}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
