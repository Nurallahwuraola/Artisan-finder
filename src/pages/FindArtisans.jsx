import React, { useState } from "react";
import "./FindArtisans.css";
import { artisans } from "../data/artisans";
import { Link } from "react-router-dom";

//Main Page Heading
function FindArtisans() {

//Search and filter status
const [searchTerm, setSearchTerm] = useState("");
const [searchLocation, setSearchLocation] =
useState("");
const [category, setCategory] = useState("All Categories"); 
const [location, setLocation] = useState("All Locations");
const [rating, setRating] = useState("Top Rated");
const [verifiedOnly, setVerifiedOnly] = useState(false);

//Main artisan category
const mainCategories = [
"Plumber",
"Electrician",
"Carpenter",
"Tailor",
"Painter",
"Hair Stylist"
];

//Filter artisans
let filteredArtisans = artisans.filter((artisan) => {

const matchesSearch =

artisan.name.toLowerCase().includes(searchTerm.toLowerCase()) ||

artisan.skill.toLowerCase().includes(searchTerm.toLowerCase()) ||

artisan.location.toLowerCase().includes(searchTerm.toLowerCase());

const matchesSearchLocation = 
searchLocation === "" ||
artisan.location.toLowerCase() ===
searchLocation.toLowerCase();

const matchesCategory = 
category === "All Categories" ||
(category === "Others" 
? !mainCategories.some(
    (skill) => skill.toLowerCase() ===
    artisan.skill.toLowerCase()
)

: artisan.skill.toLowerCase() ===
category.toLowerCase());

const matchesLocation = 
location === "All Locations" ||
artisan.location.toLowerCase() ===
location.toLowerCase();

const matchesVerified =
!verifiedOnly || artisan.status.toLowerCase() ===
"verified";

return (
matchesSearch &&
matchesSearchLocation &&
matchesCategory &&
matchesLocation &&
matchesVerified
);
});

//Sort by rating
if (rating === "Highest Rating") {
    filteredArtisans.sort((a, b) => b.rating - a.rating);
} else if (rating === "Lowest Rating") {
filteredArtisans.sort((a, b) => a.rating - b.rating);
}

return (

<main className="find-artisan-name">

<section className="search-section">

<h1>
    <b>Find</b> the Right <b>Artisan</b> for You
</h1>

<p>Discover skilled professionals and get the help you need for your needs</p>

<form className="artisan-search" 
onSubmit={(event) => event.preventDefault()}
>

<input type="text" placeholder="What service are you looking for?" 
value={searchTerm}
onChange={(event) => setSearchTerm(event.target.value)}
/>

<select 
value={searchLocation} 
onChange={(event) => setSearchTerm(event.target.value)}
>

<option value="">All Location</option>
<option value="Ikeja">Ikeja</option>
<option value="Lekki">Lekki</option>
<option value="Surulere">Surulere</option>
<option value="Abeokuta">Abeokuta</option>
<option value="Ajah">Ajah</option>
<option value="Yaba">Yaba</option>
<option value="Iyana paja">Iyana paja</option>
<option value="Oshogbo">Oshogbo</option>
<option value="Lagos">Lagos</option>
<option value="Ogun">Ogun</option>
</select>

<button type="Submit">Search</button>

</form>

</section>

<section className="filter-section">

<div className="filter-heading">
<h3>Filter by:</h3>
</div>

<div className="filter-options">

<select value={category}
onChange={(event) => setCategory(event.target.value)}
>

<option value="All Categories">All Categories</option>
<option value="Plumber">Plumber</option>
<option value="Electrician">Electrician</option>
<option value="Carpenter">Carpenter</option>
<option value="Tailor">Tailor</option>
<option value="Painter">Painter</option>
<option value="Hair Stylist">Hair Stylist</option>
<option value="Others">Others</option>
</select>

<select value={location}
onChange={(event) => setLocation(event.target.value)}
>

<option value="">All Location</option>
<option value="Ikeja">Ikeja</option>
<option value="Lekki">Lekki</option>
<option value="Surulere">Surulere</option>
<option value="Abeokuta">Abeokuta</option>
<option value="Ajah">Ajah</option>
<option value="Yaba">Yaba</option>
<option value="Iyana paja">Iyana paja</option>
<option value="Oshogbo">Oshogbo</option>
<option value="Lagos">Lagos</option>
<option value="Ogun">Ogun</option>
</select>



<select 
value={rating} 
onChange={(event) => setRating(event.target.value)}
>

<option value="Top Rated">Top Rated</option>
<option value="Highest Rating">Highest Rating</option>
<option value="Lowest Rating">Lowest Rating</option>

</select>

<label className="verified-filter">
<input type="checkbox" checked={verifiedOnly}
onChange={(event) => setVerifiedOnly(event.target.checked)}
/>
Verified Only
</label>

</div>

</section>

<section className="results-section">

<div className="results-heading">
<h2>Search Results</h2>
<span>({filteredArtisans.length} artisans found)</span>
</div>

<div className="artisan-grid">
{filteredArtisans.length > 0 ? (

filteredArtisans.map((artisan) => (

 <div className="artisan-card" key={artisan.id}>

<div className="artisan-avatar">

{artisan.image ? (
<img src={artisan.image} alt={artisan.name} />
) : (
artisan.name
.split(" ")
.map((word) => word[0])
.join("")
.slice(0, 2)
)}

</div>

<div className="artisan-info">

<div className="artisan-name-row">

<h3>{artisan.name}</h3>

{artisan.status.toLowerCase() === "verified" && (

<span className="verified-badge">
Verified
</span>
)}

</div>

<p className="artisan-skill">
{artisan.skill}
</p>

<p className="artisan-rating">
&#9733; {artisan.rating}
<span>({artisan.reviews} reviews)</span>
</p>

<p className="artisan-location">
&#8982; {artisan.location}
</p>

<p className="artisan-price">
&#8358; {artisan.price.toLocaleString("en-NG")}
</p>

</div>

<Link
to={`/artisan/${artisan.id}`}
className="book-button"
>
View Profile
</Link>

</div>

))

) : (

<p className="no-results">
No artisans found. Try changing your search or filters
</p>

)}

</div>

</section>


</main>

);
}


export default FindArtisans;





