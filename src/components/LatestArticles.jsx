import { useState } from "react";
import { latestArticles } from "../data/latestArticles";

export default function LatestArticles() {

  const [activeCategory, setActiveCategory] = useState("All");


  const categories = [
    "All",
    "Technology",
    "Travel",
    "Lifestyle",
    "Business",
  ];



  const filtered =
    activeCategory === "All"
      ? latestArticles
      : latestArticles.filter(
          (item) => item.category === activeCategory
        );



  return (

    <section className="
      max-w-7xl
      mx-auto
      px-5
      sm:px-8
      lg:px-6
      mt-14
      sm:mt-20
    ">


      {/* Heading Section */}

      <div className="
        flex
        flex-col
        lg:flex-row
        justify-between
        items-start
        lg:items-center
        gap-5
        mb-8
      ">


        <div>

          <h2 className="
            text-3xl
            sm:text-4xl
            font-bold
            text-black
          ">
            Latest Articles
          </h2>


          <p className="
            text-gray-500
            mt-2
            text-sm
            sm:text-base
          ">
            Discover our newest blog posts.
          </p>

        </div>




        {/* Sort Dropdown */}

        <select
        className="
          border
          rounded-lg
          px-4
          py-2
          w-full
          sm:w-auto
          outline-none
          cursor-pointer
        "
        >

          <option>
            Newest
          </option>

          <option>
            Oldest
          </option>

          <option>
            Popular
          </option>


        </select>


      </div>







      {/* Category Filters */}

      <div className="
        flex
        flex-wrap
        gap-3
        mb-10
      ">


        {
          categories.map((cat)=>(


            <button
            key={cat}
            onClick={()=>setActiveCategory(cat)}
            className={`
              px-4
              sm:px-5
              py-2
              rounded-full
              text-sm
              sm:text-base
              transition-all
              duration-300

              ${
                activeCategory === cat
                ?
                "bg-purple-600 text-white shadow-md"
                :
                "bg-gray-100 hover:bg-gray-200"
              }
            `}
            >

              {cat}

            </button>


          ))
        }


      </div>








      {/* Article Cards */}

      <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        gap-6
        sm:gap-8
      ">


      {
        filtered.map((article)=>(


          <article
          key={article.id}
          className="
            bg-white
            rounded-2xl
            overflow-hidden
            shadow-md
            hover:shadow-xl
            hover:-translate-y-1
            transition-all
            duration-300
          "
          >



            {/* Image */}

            <img
            src={article.image}
            alt={article.title}
            className="
              w-full
              h-48
              sm:h-52
              lg:h-56
              object-cover
            "
            />






            {/* Content */}

            <div className="
              p-5
              sm:p-6
            ">


              <span className="
                text-sm
                text-purple-600
                font-semibold
              ">
                {article.category}
              </span>





              <h3 className="
                text-lg
                sm:text-xl
                font-bold
                mt-3
                leading-snug
                hover:text-purple-600
                cursor-pointer
                transition
              ">
                {article.title}
              </h3>






              <div className="
                mt-5
                flex
                flex-col
                sm:flex-row
                justify-between
                gap-2
                text-gray-500
                text-sm
              ">


                <span>
                  {article.author}
                </span>


                <span>
                  {article.date}
                </span>


              </div>



            </div>



          </article>


        ))
      }


      </div>


    </section>

  );
}