"use client"
import React from 'react'
import styles from './Services.module.css';
import SectionHeading from '@/components/landing/section-heading/sectionheading';

const ServiceTypes = ({ service }) => {
    return (
        <div>
            <div className={`${styles.servicesPage}`}>
                <div className="max-w-screen-xl mx-auto px-4 md:px-0">
                    <div className="flex items-start justify-center md:gap-5 flex-col md:flex-row">
                        <div className="flex flex-col md:w-1/3">
                            <SectionHeading
                                title={service?.name}
                                secondPart={"Made Simple"}
                            />
                        </div>
                        <div className="md:w-2/3 md:py-5">
                            <div
                                dangerouslySetInnerHTML={{ __html: service.description }}
                            />
                        </div>
                    </div>
                    {service.benefits && service.benefits.length > 0 && (
                        <section className="pt-12">
                            <div className="text-center">
                                <SectionHeading
                                    maintitle="Why Choose"
                                    title="Benefits"
                                    secondPart=" with Us"
                                />
                                <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6 ">
                                    {service.benefits.map((type, i) => {
                                        return (
                                            <div
                                                key={i}
                                                className="border rounded-xl p-6 shadow-sm hover:shadow-md transition bg-white flex items-center justify-center flex-col gap-3"
                                            >
                                                <div>
                                                    <div className='w-16 h-16 rounded-md bg-[var(--rv-secondary)] p-2'>
                                                        <img src={`${process.env.NEXT_PUBLIC_DATA_API}/${type.icon.url}`} alt={type.title}  className='w-full h-full object-cover invert' />
                                                    </div>
                                                </div>
                                                <h3 className="font-bold ">{type.title}</h3>
                                                <p className="text-sm text-gray-600" dangerouslySetInnerHTML={{ __html: type.description }}></p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </section>
                    )}

                    {service.features && service.features.length > 0 && (
                        <section className="pt-12">
                            <div className="text-center">
                                <SectionHeading
                                    maintitle="Why Choose"
                                    title="Features"
                                    secondPart=" with Us"
                                />
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left mt-8">
                                    {service.features.map((item, i) => {
                                        return (
                                            <div
                                                key={i}
                                                className="flex items-center flex-col text-center justify-center gap-3 bg-white border rounded-xl p-6 shadow-sm hover:shadow-md transition"
                                            >
                                                <div>
                                                    <div className='w-16 h-16 rounded-md'>
                                                        <img src={`${process.env.NEXT_PUBLIC_DATA_API}/${item.icon.url}`} alt={item.title}  className='w-full h-full object-cover' />
                                                    </div>
                                                </div>
                                                <h5 className="font-bold ">{item.title}</h5>
                                                <p className="text-sm text-gray-600" dangerouslySetInnerHTML={{ __html: item.description }}></p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ServiceTypes