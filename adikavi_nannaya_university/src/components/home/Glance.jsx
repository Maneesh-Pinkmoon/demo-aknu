import React from "react";
import { glanceData } from "../../siteData/homeData";

const Glance = () => {
  return (
    <section className="pt-16 bg-white px-4 sm:px-16" id="glance-aknu">
      <div className="container">
        <h2 className="text-3xl font-bold text-teal-800 mb-4">
          Glance @ AKNU
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-3">
          {glanceData.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 w-full aspect-square flex flex-col justify-center items-center text-center"
            >
              <p
                className={`text-[36px] sm:text-[48px] font-extrabold mb-1 ${item.color}`}
              >
                {item.value}
              </p>
              <p className="text-gray-700 text-lg  text-[10px] sm:text-[18px]  font-medium px-3">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Glance;
