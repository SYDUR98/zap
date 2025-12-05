import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

const ReviewsCard = ({ rewiew }) => {
  return (
    <div className="relative bg-white rounded-xl shadow-lg border border-gray-100 p-6 w-full transform transition-transform duration-300 hover:scale-105">
      <FaQuoteLeft className="text-[#8EC5C3] text-3xl mb-4" />
      <p className="text-gray-700 leading-relaxed mb-5">{rewiew.review}</p>
      <hr className="border-dashed border-[#8EC5C3] mb-4" />
      <div className="flex items-center gap-3">
        <img
          src={rewiew.user_photoURL}
          alt={rewiew.userName}
          className="w-12 h-12 rounded-full"
        />
        <div className="text-left">
          <h4 className="font-bold text-[#003D4D]">{rewiew.userName}</h4>
          <p className="text-sm text-gray-500">Customer</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewsCard;
