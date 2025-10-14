"use client";
import styles from "./faq.module.css";
import React, { useState } from "react";
import SectionHeading from "@/components/landing/section-heading/sectionheading";
import Link from "next/link";

const FaqSection = ({ faq = [], showAll = false }) => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(index === openIndex ? null : index);
  };

  const faqsToShow = showAll ? faq : faq.slice(0, 3);

  return (
    <div className={`${styles.ourFaqs} section`}>
      <div className={`${styles.ourFaqsHadding}`}>
        <SectionHeading
          smalltitle="FAQs"
          title="Have Questions?"
          secondPart="We Have Answers"
          paragraph="Our FAQ section provides clear, concise answers to common questions—helping you understand your options and make informed financial decisions with confidence."
        />
      </div>

      <div className={`${styles.ourFaqsContent}`}>
        {faqsToShow.map((item, index) => (
          <div key={index} className={`${styles.ourFaqsCard}`}>
            <button
              onClick={() => toggle(index)}
              className={`${styles.FaqSSbtitle} ${
                openIndex === index ? styles.active : ""
              }`}
            >
              <span>{item.question}</span>
              <span className={`${styles.FaqSectionButton}`}>
                {openIndex === index ? "\u25B2" : "\u25BC"}
              </span>
            </button>
            {openIndex === index && (
              <div className={`${styles.FaqSectiondisc}`}>
                <div dangerouslySetInnerHTML={{ __html: item.answer }} />
              </div>
            )}
          </div>
        ))}
      </div>

      {!showAll && (
        <div className="flex justify-center mt-6">
          <Link className="btn btn-primary" href="/faq">
            <span>More FAQ&#39;s</span>
          </Link>
        </div>
      )}
    </div>
  );
};

export default FaqSection;
