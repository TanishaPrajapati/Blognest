import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import Featured from "../components/Featured";
import Trending from "../components/Trending";
import LatestArticles from "../components/LatestArticles";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

function Home(){

 return(
  <>
   <Navbar />

   <Hero />

   <Categories />

   <Featured />

   <Trending />

   <LatestArticles />

   <Newsletter />

   <Footer />
  </>
 )

}

export default Home;