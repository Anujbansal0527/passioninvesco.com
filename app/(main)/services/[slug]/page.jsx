// page.jsx
import RvBreadcrumbs from "@/components/landing/page-breadcrumbs/rvbreadcrumbs";
import Link from "next/link";
import ServiceTypes from "./ServiceTypes";
import { getServiceData } from "@/lib/functions";
import styles from "./Services.module.css";

export default async function ServicePage({ params }) {
  const { slug } = params;

  // Fetch all services
  const services = await getServiceData();

  // Generate slug URLs for each service
  const servicesWithSlug = services.map((item) => ({
    ...item,
    slugUrl: item.name
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]/g, ""),
  }));

  // Find the current service
  const service = servicesWithSlug.find((item) => item.slugUrl === slug);

  // Handle missing service
  if (!service) {
    return (
      <div className="max-w-screen-xl mx-auto py-20 text-center px-4">
        Service not found
      </div>
    );
  }

  return (
    <div>
      {/* Breadcrumb */}
      <RvBreadcrumbs maintitle={service.name} />

      <div className="section">
        {/* Service details */}
        <ServiceTypes service={service} />

        {/* Call-to-action */}
        <div className={`${styles.calltoacton} mt-10`}>
          <div className="max-w-screen-xl mx-auto px-4 md:px-0">
            <div
              className={`${styles.rvcard} p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-4`}
            >
              <div className="text-center md:text-left">
                Start your retirement planning today with Matrika Investments
                IMF and enjoy a stress-free tomorrow.
              </div>
              <div>
                <Link
                  href={service.getInTouchButtonLink || "/contact-us"}
                  className="btn btn-primary"
                >
                  <span>Plan Your Retirement</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
