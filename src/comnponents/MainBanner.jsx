import React from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

const MainBanner = () => {
  return (
    <div className="relative w-full overflow-hidden">

      {/* Desktop Banner */}
      <img
        src={assets.main_banner_bg}
        alt="banner"
        className="hidden md:block w-full h-auto object-cover"
      />

      {/* Mobile Banner */}
      <img
        src={assets.main_banner_bg_sm}
        alt="banner"
        className="block md:hidden w-full h-[480px] object-cover"
      />

      {/* Content */}
      <div
        className="
          absolute inset-0
          flex flex-col
          justify-center
          items-center md:items-start
          text-center md:text-left
          px-4 sm:px-6 md:px-12 lg:px-20
        "
      >

        {/* Heading */}
        <h1
          className="
            text-2xl
            sm:text-3xl
            md:text-4xl
            lg:text-5xl
            font-bold
            leading-tight
            max-w-xs
            sm:max-w-md
            md:max-w-lg
          "
        >
          Freshness You Can Trust,
          Savings You Will Love!
        </h1>

        {/* Buttons */}
        <div
          className="
            flex flex-col
            sm:flex-row
            items-center
            gap-4
            mt-6
            w-full
            sm:w-auto
          "
        >

          {/* Shop Now */}
          <Link
            to="/products"
            className="
              group
              flex items-center justify-center gap-2
              w-full sm:w-auto
              px-6 sm:px-8
              py-3
              bg-primary
              hover:bg-primary-dull
              text-white
              rounded-lg
              font-medium
              transition
              cursor-pointer
            "
          >
            Shop Now

            <img
              src={assets.white_arrow_icon}
              alt="arrow"
              className="
                w-4
                transition-transform
                group-hover:translate-x-1
              "
            />
          </Link>

          {/* Explore Deals */}
          <Link
            to="/products"
            className="
              hidden md:flex
              items-center gap-2
              px-6 py-3
              font-medium
              transition
              cursor-pointer
            "
          >
            Explore Deals

            <img
              src={assets.black_arrow_icon}
              alt="arrow"
              className="
                w-4
                transtion group-focus:translate-x-1
              "
            />
          </Link>

        </div>
      </div>
    </div>
  );
};

export default MainBanner;