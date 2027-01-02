import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { artisans } from "../data/artisans";
import "./BookingForm.css";

function BookingForm() {
const { id } = useParams();

const artisan = artisans.find(
    (item) => item.id === Number(id)
);

const [name, setName] = useState("");
const [date, setDate] = useState("");
const [message, setMessage] = useState("");
const [submitted, setSubmitted] = useState(false);


//Handle booking form submission

function handleSubmit(event) {
event.preventDefault();
setSubmitted(true);
}

return (
<section className="booking-section">
<div className="booking-container">

<h2>Book This Artisan</h2>

{artisan && (
<p>
Booking with: <strong>{artisan.name}</strong>
<br /> 
Service: {artisan.skill}
</p>
)}

<p>Fill in your details to request a service.</p>

{submitted ? (
<div className="booking-success">

<h3>Booking Successful!</h3>
<p>Thank you, {name}. Your booking request has been submitted</p>
</div>

) : (

<form onSubmit={handleSubmit}>

<label htmlFor="customer-name">Your Name</label>
<input id="customer-name" type="text" placeholder="Enter your full name" value={name} 
onChange={(event) =>
    setName(event.target.value)} required
/>

<label htmlFor="booking-date">Preferred Date</label>
<input id="booking-date" type="date"  value={date} 
onChange={(event) =>
    setDate(event.target.value)} required
/>

<label htmlFor="booking-message">Additional Message</label>
<textarea id="booking-message" placeholder="Describe the service you need..."  value={message} 
onChange={(event) =>
    setMessage(event.target.value)} required
/>

<button type="submit">Confirm Booking</button>

</form>
)}

</div>
</section>
);
}

export default BookingForm;





