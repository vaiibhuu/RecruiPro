import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import "../App.css";
import google from "../assets/google.png";
import amazon from "../assets/amazon.png";
import microsoft from "../assets/microsoft.png";
import infosys from "../assets/infosys.png";
// import tcs from "../assets/tcs.png";

import { Autoplay } from "swiper/modules";

const companies = [
    {
      name: "Google",
      image: google,
      info: "Top tech company",
    },
    {
      name: "Amazon",
      image: amazon,
      info: "E-commerce giant",
    },
    {
      name: "Microsoft",
      image: microsoft,
      info: "Software leader",
    },
    {
      name: "Infosys",
      image: infosys,
      info: "IT services company",
    },
    // {
    //   name: "TCS",
    //   image: tcs,
    //   info: "Indian IT company",
    // },
  ];

const CompaniesCarousel = () => {
  return (
    <div style={{ padding: "40px" }}>
      <h2>Top Companies</h2>

      <Swiper
        modules={[Autoplay]}
        spaceBetween={20}
        slidesPerView={3}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        loop={true}
      >
        {companies.map((company, index) => (
          <SwiperSlide key={index}>
            <div style={cardStyle}>
              <img src={company.image} alt={company.name} style={imgStyle} />
              <h3>{company.name}</h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

const cardStyle = {
  textAlign: "center",
  padding: "20px",
  border: "1px solid #ddd",
  borderRadius: "10px",
  background: "#fff",
};

const imgStyle = {
  width: "100px",
  height: "100px",
  objectFit: "contain",
};

export default CompaniesCarousel;   // ✅ THIS IS REQUIRED