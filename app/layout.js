import { Montserrat_Alternates, Poppins } from "next/font/google";
import "./globals.css";
import RenewalPopup from "@/components/renewalPopup";
import { SubscriptionProvider } from "@/context/SubscriptionContext";
import { SpeedInsights } from "@vercel/speed-insights/next"
import { getSiteData } from "@/lib/functions";
import { ToastContainer } from "react-toastify";

const montserratAlternates = Montserrat_Alternates({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-montserrat-alternates",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const siteData = await getSiteData();
  return {
    title: {
      default: siteData?.websiteName,
      template: `%s - ${siteData?.websiteName}`,
    },
    description: siteData?.websiteName,
    openGraph: {
      title: siteData?.websiteName,
      description: siteData?.websiteName,
      type: "website",
      locale: "en_IN",
      siteName: siteData?.websiteName,
      url: `http://${siteData?.websiteName}`,
    },
    twitter: {
      card: "summary_large_image",
      title: siteData?.websiteName,
      description: siteData?.websiteName,
    },
    authors: [siteData?.websiteName],
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${montserratAlternates.variable} ${poppins.variable}`}> {/* ✅ UPDATED */}
      <body>
        <SubscriptionProvider>
          <SpeedInsights />
          <RenewalPopup />
          <div className="bg-white">
            {children}
          </div>
           <ToastContainer position="top-right" autoClose={3000} />
        </SubscriptionProvider>
      </body>
    </html>
  );
}
