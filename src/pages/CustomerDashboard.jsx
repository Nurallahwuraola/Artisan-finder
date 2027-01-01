import '../dashboards/Dashboard.css';

function CustomerDashboard() {
  const bookings = [
    {
      id: 1,
      service: 'Plumbing Service',
      artisan: 'John Doe',
      status: 'Pending',
    },
    {
      id: 2,
      service: 'Electrical Service',
      artisan: 'Mary James',
      status: 'Completed',
    },
  ];

  const favourites = [
    {
      id: 1,
      name: 'John the Plumber',
      skill: 'Plumbing',
    },
    {
      id: 2,
      name: 'Mary the Electrician',
      skill: 'Electrical Services',
    },
  ];

  const pendingBookings = bookings.filter(
    (booking) => booking.status === 'Pending'
  ).length;

  return (
    <div className="dashboard-container">

      {/* LEFT SIDEBAR */}
      <aside className="dashboard-sidebar">
        <h2>Artisan Finder</h2>

        <nav>
          <a href="#customer-dashboard">Dashboard</a>
          <a href="#my-bookings">My Bookings</a>
          <a href="#my-favourites">My Favourites</a>
          <a href="#customer-profile">Profile</a>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="dashboard-main" id="customer-dashboard">

        {/* WELCOME SECTION */}
        <div className="dashboard-welcome">
          <h1>Welcome Back!</h1>
          <p>Manage your bookings and favourite artisans here.</p>
        </div>

        {/* SUMMARY CARDS */}
        <div className="dashboard-cards">

          <div className="dashboard-card">
            <h3>Total Bookings</h3>
            <h2>{bookings.length}</h2>
          </div>

          <div className="dashboard-card">
            <h3>Pending Bookings</h3>
            <h2>{pendingBookings}</h2>
          </div>

          <div className="dashboard-card">
            <h3>Favourite Artisans</h3>
            <h2>{favourites.length}</h2>
          </div>

        </div>

        {/* RECENT BOOKINGS */}
        <section className="dashboard-bookings" id="my-bookings">
          <h2>Recent Bookings</h2>

          {bookings.map((booking) => (
            <div className="booking-item" key={booking.id}>
              <div>
                <h3>{booking.service}</h3>
                <p>Artisan: {booking.artisan}</p>
              </div>

              <span className="booking-status">
                {booking.status}
              </span>
            </div>
          ))}

        </section>

        {/* FAVOURITE ARTISANS */}
        <section className="dashboard-favourites" id="my-favourites">
          <h2>My Favourite Artisans</h2>

          {favourites.map((artisan) => (
            <div className="favourite-item" key={artisan.id}>
              <div>
                <h3>{artisan.name}</h3>
                <p>{artisan.skill}</p>
              </div>

              <span>★ Favourite</span>
            </div>
          ))}

        </section>

        {/* CUSTOMER PROFILE */}
        <section className="dashboard-favourites" id="customer-profile">
          <h2>My Profile</h2>
          <p>Customer profile information will appear here.</p>
        </section>

      </main>
    </div>
  );
}

export default CustomerDashboard;
