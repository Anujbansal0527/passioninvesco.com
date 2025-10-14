// app/faq/page.jsx
import React from "react";
import { getFaqs } from "@/lib/functions";
import FaqSection from "@/components/landing/faq/faqsection";
import RvBreadcrumbs from "@/components/landing/page-breadcrumbs/rvbreadcrumbs";

const page = async () => {
  // Fetch all FAQs
  const faqs = await getFaqs();

  return (
    <div className="">
      <RvBreadcrumbs maintitle="Faq's" />
      {/* Heading Section */}
      <FaqSection faq={faqs} showAll={true} />
    </div>
  );
};

export default page;
