import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { Reveal } from "./ui";

const companies = [
  {
    name: "Kevalon Technology",
    logo: "https://res.cloudinary.com/dirqmm0ky/image/upload/v1770038233/Screenshot_2026-02-02_184509-removebg-preview_jvl967.png",
  },
  {
    name: "Techmicra",
    logo: "https://techmicra.co.in/img/core-img/techlogo.png",
  },
  {
    name: "Airson Web Solutions",
    logo: "https://airsonweb.com/assets/images/resources/logo.png",
  },
  {
    name: "Metro Midas",
    logo: "https://metromidas.com/static/media/metro-midas-logo.79bdbaa635b26da0dfab.png",
  },
  {
    name: "Astniq",
    logo: "/astniq-logo.webp",
    url: "https://astniq.com/",
  },
];

const AssociatedCompanies = () => {
  const slides = [...companies, ...companies];

  return (
    <section className="w-full bg-white pb-6">
      <div className="bg-[#CBDCEE] rounded-b-[40px] lg:rounded-b-[88px] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <h3 className="font-display text-2xl sm:text-[32px] font-bold text-[#03224B] leading-tight mb-3">
              Loved By Developers, Trusted By Growing Companies
            </h3>
            <p className="text-sm sm:text-base text-[#2F4866]">
              Our engineering partners and hiring ecosystem collaborate with us
              to build software and mentor industry-ready talent.
            </p>
          </Reveal>

          <Swiper
            modules={[Autoplay]}
            spaceBetween={20}
            slidesPerView={2}
            loop
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              640: { slidesPerView: 3, spaceBetween: 20 },
              768: { slidesPerView: 4, spaceBetween: 24 },
              1024: { slidesPerView: 5, spaceBetween: 24 },
            }}
          >
            {slides.map((company, index) => {
              const card = (
                <div className="h-20 flex items-center justify-center px-4 py-3 rounded-[8px] bg-white/85 hover:bg-white border border-[#CBDCEE] transition-all duration-200 group">
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="max-h-11 max-w-[140px] w-auto h-auto object-contain grayscale group-hover:grayscale-0 opacity-75 group-hover:opacity-100 transition-all duration-200"
                    width={140}
                    height={44}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              );

              return (
                <SwiperSlide key={`${company.name}-${index}`}>
                  {company.url ? (
                    <a
                      href={company.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={company.name}
                      className="block"
                    >
                      {card}
                    </a>
                  ) : (
                    card
                  )}
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default AssociatedCompanies;
