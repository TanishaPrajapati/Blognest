import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="
      bg-[#070B1A]
      text-gray-300
      px-5
      sm:px-8
      lg:px-20
      pt-12
      sm:pt-16
      pb-8
    ">

      {/* Main Footer */}
      <div className="
        max-w-7xl
        mx-auto
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-4
        gap-10
      ">


        {/* Logo + Description */}
        <div>

          <h1 className="
            text-3xl
            sm:text-4xl
            font-bold
            text-white
          ">
            Blog
            <span className="text-purple-500">
              Nest
            </span>
          </h1>


          <p className="
            mt-4
            text-sm
            leading-6
            text-gray-400
            max-w-sm
          ">
            Discover inspiring stories, tutorials,
            technology updates, travel guides,
            lifestyle blogs and much more.
          </p>



          {/* Social Icons */}
          <div className="
            flex
            flex-wrap
            gap-3
            mt-6
          ">

            {
              [
                FaFacebookF,
                FaTwitter,
                FaInstagram,
                FaLinkedinIn,
                FaYoutube
              ].map((Icon,i)=>(

                <div
                key={i}
                className="
                  w-10
                  h-10
                  flex
                  items-center
                  justify-center
                  rounded-full
                  bg-[#111833]
                  hover:bg-purple-600
                  hover:-translate-y-1
                  transition
                  cursor-pointer
                "
                >

                  <Icon className="
                    text-white
                    text-sm
                  "/>

                </div>

              ))
            }

          </div>

        </div>





        {/* Quick Links */}
        <div>

          <h2 className="
            text-lg
            sm:text-xl
            font-semibold
            text-white
            mb-4
          ">
            Quick Links
          </h2>


          <ul className="
            space-y-3
            text-sm
          ">

          {
            [
              "Home",
              "About Us",
              "Trending",
              "Categories",
              "Contact Us"
            ].map((item,i)=>(

              <li
              key={i}
              className="
                hover:text-purple-400
                cursor-pointer
                transition
              "
              >

              › {item}

              </li>

            ))
          }

          </ul>


        </div>







        {/* Categories */}

        <div>


          <h2 className="
            text-lg
            sm:text-xl
            font-semibold
            text-white
            mb-4
          ">
            Categories
          </h2>



          <ul className="
            space-y-3
            text-sm
          ">

          {
            [
              "Technology",
              "Travel",
              "Lifestyle",
              "Business",
              "Health & Fitness",
              "Food & Recipes"
            ].map((item,i)=>(


              <li
              key={i}
              className="
              hover:text-purple-400
              cursor-pointer
              transition
              "
              >

              › {item}

              </li>


            ))
          }

          </ul>


        </div>







        {/* Newsletter */}

        <div>


          <h2 className="
            text-lg
            sm:text-xl
            font-semibold
            text-white
            mb-4
          ">
            Newsletter
          </h2>



          <p className="
            text-sm
            text-gray-400
            mb-4
          ">
            Subscribe and get our latest articles
            in your inbox every week.
          </p>




          <div className="
            flex
            flex-col
            sm:flex-row
            bg-[#111833]
            rounded-lg
            overflow-hidden
          ">


            <input
            type="email"
            placeholder="Enter your email"
            className="
              w-full
              bg-transparent
              px-4
              py-3
              text-sm
              outline-none
            "
            />


            <button
            className="
              bg-purple-600
              px-5
              py-3
              text-white
              text-sm
              hover:bg-purple-700
              transition
            "
            >
              Send
            </button>


          </div>




          <button
          className="
            mt-4
            w-full
            bg-linear-to-r
            from-purple-600
            to-indigo-600
            py-3
            rounded-lg
            text-white
            font-medium
            hover:opacity-90
            transition
          "
          >
            Subscribe Now
          </button>


        </div>


      </div>






      {/* Bottom Footer */}

      <div
      className="
        border-t
        border-gray-800
        mt-12
        pt-6
        flex
        flex-col
        md:flex-row
        justify-between
        items-center
        gap-5
        text-sm
        text-gray-500
        text-center
      "
      >


        <p>
          © 2026 BlogNest. All rights reserved.
        </p>




        <div className="
          flex
          flex-wrap
          justify-center
          gap-3
        ">

          <span className="hover:text-white cursor-pointer">
            Privacy Policy
          </span>

          <span>|</span>

          <span className="hover:text-white cursor-pointer">
            Terms
          </span>

          <span>|</span>

          <span className="hover:text-white cursor-pointer">
            Cookies
          </span>

        </div>




        <div
        className="
          w-10
          h-10
          rounded-full
          bg-[#111833]
          flex
          items-center
          justify-center
          cursor-pointer
          hover:bg-purple-600
          transition
        "
        >
          ↑
        </div>


      </div>


    </footer>
  );
};


export default Footer;