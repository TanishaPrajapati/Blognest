import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


function About(){

return(
<>
<Navbar />

<div className="max-w-7xl mx-auto px-6 py-20">

<h1 className="text-4xl font-bold">
About BlogNest
</h1>

<p className="mt-4">
A professional blogging platform.
</p>

</div>

<Footer />

</>
)

}

export default About;