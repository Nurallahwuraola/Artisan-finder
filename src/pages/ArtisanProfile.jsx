import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { artisans } from "../data/artisans";
import "./ArtisanProfile.css";

function ArtisanProfile() {
const navigate = useNavigate();

const { id } = useParams();

const artisan = artisans.find(
    (item) => item.id === Number(id)
);

if (!artisan) {
    return <h2>Artisan not found</h2>
}

const initials = artisan.name
.split(" ")
.map((word) => word[0])
.join("")
.slice(0, 2);

return (
<main className="profile-page">

<div className="profile-container">

<div className="profile-header">

<div className="profile-avatar">
{artisan.image ? (
<img src={artisan.image} alt={artisan.name} />
) : (
    initials
)}
</div>

<div className="profile-heading">
<h1>{artisan.name}</h1>

<p>{artisan.skill}</p>

{artisan.status.toLowerCase() === "verified" && (
<span className="profile-verified">
&#10003; Verified Artisan
</span>
)}
</div>

</div>

<div className="profile-details">

<h2>About This Artisan</h2>

<p>{artisan.description}</p>

<div className="profile-info">
<p>&#128205; Location: {artisan.location}</p>
<p>&#11088; Rating: {artisan.rating} ({artisan.reviews} reviews)</p>
<p>&#128176; Price: {artisan.price.toLocaleString("en-NG")}</p>

</div>

</div>

<button className="profile-book-button" type="button" 
onClick={() => navigate(`/booking/${artisan.id}`)}
>
Book This Artisan
</button>

</div>


</main>


);
}


export default ArtisanProfile;





