import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


function CategoriesPage(){

return(
<>
<Navbar />

<div className="max-w-7xl mx-auto px-6 py-20">

<h1 className="text-4xl font-bold">
Blog Categories
</h1>

<p className="mt-4 text-gray-600">
Explore technology, travel, lifestyle and more categories.
</p>

</div>

<Footer />

</>
)

}

export default CategoriesPage;