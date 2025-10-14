import { InputForm } from "@/components/contact-form/contactForm";
import Image from "next/image";
import styles from "./contact.module.css";
import Link from "next/link";
import SectionHeading from "@/components/landing/section-heading/sectionheading";

export default async function ContactUs({ siteData, services }) {
  return (
    <section>
      <div className={`${styles.contactFormSection}`}>
        <div className="max-w-screen-xl mx-auto px-4 md:px-0">
          {/* Row replaced */}
          <div className={`${styles.contactsfRow} flex flex-wrap -mx-3`}>
            {/* Left Column */}
            <div
              className={`${styles.contactsfCol1} w-full md:w-1/2 px-3 section`}
            >
              <SectionHeading
                smalltitle="Contact Us"
                title="Start the Conversation"
                paragraph="Whether you're just starting your financial journey or refining your investment strategy, we're here to guide you. From personalized advice to smart tools, our team helps you make informed decisions with confidence."
              />
              <p className="mt-2">
                Reach out today and take the next step toward your financial
                future.
              </p>

              <div
                className={`${styles.contactInfoCardrow} flex flex-col gap-4 mt-6`}
              >
                {/* Phone */}
                <div
                  className={`${styles.contactInfoCard} flex-1 min-w-[200px]`}
                >
                  <Link href={`tel:${siteData?.mobile}`}>
                    <div className={styles.contactInfoBody}>
                      <div className={styles.iconBox}>
                        <Image
                          src="/images/icones/phone.svg"
                          alt="Phone Icon"
                          width={50}
                          height={50}
                        />
                      </div>
                      <div className={styles.contactInfoContent}>
                        <h6>Phone</h6>
                        <p>{siteData?.mobile}</p>
                        <p>{siteData?.mobile2}</p>
                      </div>
                    </div>
                  </Link>
                </div>

                {/* Email */}
                <div
                  className={`${styles.contactInfoCard} flex-1 min-w-[200px]`}
                >
                  <Link href={`mailto:${siteData?.email}`}>
                    <div className={styles.contactInfoBody}>
                      <div className={styles.iconBox}>
                        <Image
                          src="/images/icones/email.svg"
                          alt="Mail Icon"
                          width={50}
                          height={50}
                        />
                      </div>
                      <div className={styles.contactInfoContent}>
                        <h6>Email</h6>
                        <p>{siteData?.email}</p>
                      </div>
                    </div>
                  </Link>
                </div>

                {/* Address */}
                <div
                  className={`${styles.contactInfoCard} flex-1 min-w-[200px]`}
                >
                  <Link href={siteData?.mapurl}>
                    <div className={styles.contactInfoBody}>
                      <div className={styles.iconBox}>
                        <Image
                          src="/images/icones/address.svg"
                          alt="Location Icon"
                          width={50}
                          height={50}
                          className="imgicon"
                        />
                      </div>
                      <div className={styles.contactInfoContent}>
                        <h6>Address</h6>
                        <p>{siteData?.address}</p>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div
              className={`${styles.contactsfCol} w-full md:w-1/2 px-3 section`}
            >
              <div className={styles.contactForm}>
                <h5>Send us a message</h5>
                <InputForm siteData={siteData} services={services} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
