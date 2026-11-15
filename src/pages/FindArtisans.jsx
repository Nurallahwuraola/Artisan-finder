import React from "react";
import "./FindArtisans.css";

//Temporary artisan information for our design preview

const sampleArtisans = [
{
id: 1,
name: "Emmanuel Okafor",
skill: "Plumber",
location: "Lagos, Nigeria",
price: "₦5,000/hr",
rating: "4.8",
reviews: 124,
verified: true,
initials: "EO"
},
{
id: 2,
name: "Blessing Adeyemi",
skill: "Tailor",
location: "Lagos, Nigeria",
price: "₦4,000/hr",
rating: "4.7",
reviews: 98,
verified: true,
initials: " BA"
},
{
id: 3,
name: "Tunde Ibrahim",
skill: "Electrician",
location: "Ikeja, Lagos",
price: "₦6,000/hr",
rating: "4.9",
reviews: 110,
verified: true,
initials: " TI"
},

];

//Main Page Heading
function FindArtisans() {
return (

<main className="find-artisan-page">

<section className="search-section">

<h1> <b>Find</b> the Right <b>Artisan</b> for You</h1>

<p>Discover skilled professionals and get the help you need for your needs</p>

<div className="artisan-search">
<input type="text" placeholder="What service are you looking for?" />

<select defaultValue="">
<option value="" disabled>
    Select Location
</option>

<option value="Lagos">Lagos</option>
<option value="Abuja">Abuja</option>
<option value="Ogun">Ogun</option>
<option value="Other">Other</option>
</select>

<button type="button"> <a href="">Search</a></button>

</div>

</section>

<section className="filter-section">

<div className="filter-heading">
<h3>Filter by:</h3>
</div>

<div className="filter-options">

<select defaultValue="All Categories">
<option>All Category</option>
<option>Plumber</option>
<option>Tailor</option>
<option>Hair Stylist</option>
<option>Electrician</option>
</select>


<select defaultValue="All Locations">
<option>All Locations</option>
<option>Lagos</option>
<option>Abuja</option>
<option>Ogun</option>
</select>

<select defaultValue="Top Rated">
<option>Top Rated</option>
<option>Highest Rating</option>
<option>Lowest Rating</option>
</select>

<label className="verified-filter">
<input type="checkbox" />
Verified Only
</label>
</div>

</section>

<section className="results-section">

<div className="result-heading">
<h2>Search Results </h2>
<span>({sampleArtisans.lenght} artisans found)</span>
</div>

<div className="artisan-grid">

{sampleArtisans.map((artisan) => (

<div className="artisan-card" key={artisan.id}>

<div className="artisan-avatar">
{artisan.initials}
</div>

<div className="artisan-info">

<div className="artisan-name-row">
<h3>{artisan.name}</h3>

{artisan.verified && (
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
{artisan.price}
</p>

</div>

<button className="book-button" type="button">
    View Profile
</button>

</div>

))}

</div>
</section>

</main>

);

}

export default FindArtisans;



