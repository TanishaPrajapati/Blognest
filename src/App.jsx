import './App.css';

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Featured from "./components/Featured";
import LatestArticles from "./components/LatestArticles";
import Footer from "./components/Footer";


function App() {

  return (

    <>

      <Navbar />


      <main>

        <Hero />

        <Categories />

        <Featured />

        <LatestArticles />

      </main>


      <Footer />


    </>

  );

}


export default App;