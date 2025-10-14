import BlogCards from '@/components/landing/blog-cards/blogcards';
import React, { Suspense } from 'react';
import Loading from './loading';
import RvBreadcrumbs from "@/components/landing/page-breadcrumbs/rvbreadcrumbs";
import { getLatestBlogs } from '@/lib/functions';
import styles from './blogpage.module.css';

export default async function Blogs() {
  const data = await getLatestBlogs();

  return (
    <div>
      {/* Breadcrumb */}
      <RvBreadcrumbs maintitle="Blogs" />

      <section className={`${styles.blogpageSection} section py-16`}>
        <div className="max-w-screen-xl mx-auto px-4 md:px-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
            <Suspense fallback={<Loading />}>
              {data?.map((item, index) => (
                <div key={index} className="">
                  <BlogCards item={item} />
                </div>
              ))}
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}
