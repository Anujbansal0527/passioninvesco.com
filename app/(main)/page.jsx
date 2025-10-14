import Homepage from "@/components/landing/hero-section/heroSection";
import Calculator from "@/components/landing/calculator/calculator";
import Realtimemarket from "@/components/landing/real-time-market/realtimemarket";
import ContactUs from "@/components/landing/contactus/contact";
import OurServices from "@/components/landing/services/ourservice";
import FaqSection from "@/components/landing/faq/faqsection";
import { getFaqs, getServiceData, getSiteData, getTestimonials } from "@/lib/functions";
import Webfeatures from "@/components/landing/webfeatures/webfeatures";
import PiPlans from "@/components/landing/pi-plans/piplans";
import Testimonials from "@/components/landing/testimonials/testimonials";
import DiffrentFunds from "@/components/landing/diffrent-funds/diffrentfunds";


export default async function Page({ children }) {

    const siteData = await getSiteData();
    const services = await getServiceData();
    const faq = await getFaqs();
    const testimonials = await getTestimonials();

    return (
        <div className="bg-slate-50 flex flex-col">
            <main>
                <Homepage siteData={siteData} />
                <Calculator />
                <Realtimemarket />
                <OurServices services={services}/>
                <Webfeatures />
                <PiPlans />
                <FaqSection faq={faq} />
                <Testimonials testimonials={testimonials} />
                <DiffrentFunds />
                <ContactUs siteData={siteData} services={services} />
            </main>
        </div>
    );
} 