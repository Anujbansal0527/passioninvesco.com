"use client";
import styles from "./realtimemarket.module.css";
import Link from "next/link";
import SectionHeading from "@/components/landing/section-heading/sectionheading";
import Image from "next/image";

export default function Realtimemarket() {
  return (
  <section className={`${styles.realtimemarketSection} section`}>
  <div className="max-w-screen-xl mx-auto px-4 md:px-0">
    <div className="flex flex-col md:flex-row justify-between items-start gap-10">
      {/* ---------- LEFT COLUMN ---------- */}
      <div className="w-full md:w-1/2">
        <div className={styles.content}>
          <div className={styles.heading}>
            <SectionHeading maintitle="Real-Time Market" title="Insights" />
          </div>

          <p>
            Financial opportunities move fast. Whether it’s market dips,
            tax deadlines, or planning for retirement, timely decisions can
            make all the difference. At Passion Invesco, we help you act
            smart and invest wisely.
          </p>

          <p>
            Even small, consistent investments can compound into significant
            wealth over time. The earlier you start, the more you can grow.
            We guide you every step of the way to achieve your long-term goals.
          </p>

          <p className="mt-4">
            <Link href="/contact-us" className="btn btn-primary">
              <span>Start Investing Today</span>
            </Link>
          </p>
        </div>
      </div>

      {/* ---------- RIGHT COLUMN ---------- */}
      <div className="w-full md:w-1/2 flex flex-col md:flex-row gap-8">
        {/* Left column of cards */}
        <div className="flex flex-col gap-6 md:w-1/2">
          {/* Card 1 */}
          <div className={`${styles.card} ${styles.delay1}`}>
            <div className={styles.cardInner}>
              <Image
                src="/images/icones/rupee-symbol-1.svg"
                alt="rupee icon"
                width={60}
                height={60}
              />
              <p>Markets are presenting great opportunities — start your investment journey today!</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className={`${styles.card} ${styles.delay2}`}>
            <div className={styles.cardInner}>
              <Image
                src="/images/icones/rupee-symbol-2.svg"
                alt="rupee icon"
                width={60}
                height={60}
              />
              <p>
                Even ₹1,000/month invested wisely can grow significantly over time. Start small, achieve big.
              </p>
              <p className="mt-3">
                <Link href="/login" className="btn btn-primary">
                  <span>Start Your SIP</span>
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Right column: single card */}
        <div className="flex justify-center md:mt-12 md:w-1/2">
          <div className={`${styles.card} ${styles.delay3}`}>
            <div className={styles.cardInner}>
              <h6>In the Last 24 Hours:</h6>
              <ul>
                <li>50 new investment plans generated</li>
                <li>₹20 Lakhs committed via SIPs</li>
                <li>8 people used the goal planner</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

  );
}
