import React from "react";

const services = [
  {
    title: "Express & Standard Delivery",
    description:
      "We deliver parcels within 24–72 hours inside major cities, with express delivery in Dhaka within 4–6 hours.",
    icon: "/icons/express.svg",
  },
  {
    title: "Nationwide Delivery",
    description:
      "We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.",
    icon: "/icons/nationwide.svg",
  },
  {
    title: "Fulfillment Solution",
    description:
      "We offer customized service with inventory management, online order processing, packaging, and after-sales support.",
    icon: "/icons/fulfillment.svg",
  },
  {
    title: "Cash on Home Delivery",
    description:
      "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.",
    icon: "/icons/cash.svg",
  },
  {
    title: "Corporate Service / Contract In Logistics",
    description:
      "Customized corporate services which include warehouse and inventory management support.",
    icon: "/icons/corporate.svg",
  },
  {
    title: "Parcel Return",
    description:
      "Reverse logistics facility allowing customers to return or exchange products.",
    icon: "/icons/return.svg",
  },
];

const Services = () => {
  return (
    <section className="py-16 bg-[#003D4D]">
      <div className="container mx-auto px-4 text-center">

        <h2 className="text-4xl font-bold text-white mb-4">Our Services</h2>
        <p className="text-gray-300 max-w-2xl mx-auto mb-12">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. 
          From personal packages to business shipments — we deliver on time, every time.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="
                bg-white p-6 rounded-xl shadow-md 
                transition-all duration-300 
                hover:bg-[#C7F461] hover:shadow-xl cursor-pointer
              "
            >
              <div className="flex justify-center mb-3">
                <img src={service.icon} className="w-14" alt={service.title} />
              </div>
              <h3 className="font-bold text-lg mb-2 text-[#003D4D]">
                {service.title}
              </h3>
              <p className="text-gray-700 text-sm">{service.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
