import { articles } from "../data/articles";
import Trending from "./Trending";
import Newsletter from "./Newsletter";

export default function Featured() {

  return (

    <section className="
      max-w-7xl
      mx-auto
      mt-12
      sm:mt-16
      px-5
      sm:px-8
      lg:px-6
    ">


      <div className="
        grid
        grid-cols-1
        lg:grid-cols-3
        gap-8
      ">



        {/* Featured Articles */}

        <div className="lg:col-span-2">


          <h2 className="
            text-2xl
            sm:text-3xl
            font-bold
            mb-6
            sm:mb-8
          ">
            Featured Articles
          </h2>





          <div className="
            grid
            grid-cols-1
            sm:grid-cols-2
            gap-6
            sm:gap-8
          ">


            {
              articles.map((item)=>(


                <article
                key={item.id}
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
                  src={item.image}
                  alt={item.title}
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


                    <h3 className="
                      text-lg
                      sm:text-xl
                      font-bold
                      leading-snug
                      hover:text-purple-600
                      cursor-pointer
                      transition
                    ">
                      {item.title}
                    </h3>





                    <div className="
                      mt-4
                      flex
                      flex-col
                      sm:flex-row
                      justify-between
                      gap-2
                      text-sm
                      text-gray-500
                    ">

                      <span>
                        {item.author}
                      </span>


                      <span>
                        {item.date}
                      </span>


                    </div>


                  </div>



                </article>


              ))
            }



          </div>



        </div>






        {/* Sidebar */}

        <aside
        className="
          space-y-8
        "
        >

          <Trending />

          <Newsletter />


        </aside>




      </div>


    </section>

  );
}