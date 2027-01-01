import { useState } from 'react';
import '../dashboards/Dashboard.css';

function ArtisanDashboard() {
  const [jobs, setJobs] = useState([
    {
      id: 1,
      customer: 'John Smith',
      service: 'Plumbing Service',
      status: 'Pending',
      amount: 15000,
    },
    {
      id: 2,
      customer: 'Mary James',
      service: 'Pipe Installation',
      status: 'Accepted',
      amount: 20000,
    },
    {
      id: 3,
      customer: 'David Brown',
      service: 'Tap Repair',
      status: 'Completed',
      amount: 10000,
    },
  ]);

  const updateJobStatus = (id, newStatus) => {
    setJobs((previousJobs) =>
      previousJobs.map((job) =>
        job.id === id
          ? { ...job, status: newStatus }
          : job
      )
    );
  };

  const pendingJobs = jobs.filter(
    (job) => job.status === 'Pending'
  ).length;

  const acceptedJobs = jobs.filter(
    (job) => job.status === 'Accepted'
  ).length;

  const completedJobs = jobs.filter(
    (job) => job.status === 'Completed'
  );

  const totalEarnings = completedJobs.reduce(
    (total, job) => total + job.amount,
    0
  );

  return (
    <div className="dashboard-container">

      {/* LEFT SIDEBAR */}
      <aside className="dashboard-sidebar">
        <h2>Artisan Finder</h2>

        <nav>
          <a href="#dashboard">Dashboard</a>
          <a href="#my-jobs">My Jobs</a>
          <a href="#my-profile">My Profile</a>
          <a href="#earnings">Earnings</a>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="dashboard-main" id="dashboard">

        {/* WELCOME SECTION */}
        <div className="dashboard-welcome">
          <h1>Welcome, Artisan!</h1>
          <p>Manage your jobs and track your earnings.</p>
        </div>

        {/* ARTISAN PROFILE */}
        <section className="artisan-profile" id="my-profile">
          <div>
            <h2>Artisan Profile</h2>
            <h3>John the Plumber</h3>
            <p>Skill: Plumbing</p>
            <p>Location: Abuja, Nigeria</p>
          </div>

          <span className="artisan-verification">
            Verification Pending
          </span>
        </section>

        {/* DASHBOARD SUMMARY */}
        <div className="dashboard-cards">

          <div className="dashboard-card">
            <h3>Total Jobs</h3>
            <h2>{jobs.length}</h2>
          </div>

          <div className="dashboard-card">
            <h3>Pending Jobs</h3>
            <h2>{pendingJobs}</h2>
          </div>

          <div className="dashboard-card">
            <h3>Accepted Jobs</h3>
            <h2>{acceptedJobs}</h2>
          </div>

          <div className="dashboard-card" id="earnings">
            <h3>Total Earnings</h3>
            <h2>₦{totalEarnings.toLocaleString()}</h2>
          </div>

        </div>

        {/* JOBS SECTION */}
        <section className="dashboard-bookings" id="my-jobs">
          <h2>My Jobs</h2>

          {jobs.map((job) => (
            <div className="booking-item" key={job.id}>

              <div>
                <h3>{job.service}</h3>
                <p>Customer: {job.customer}</p>
                <p>
                  Status: <strong>{job.status}</strong>
                </p>
                <p>
                  Amount: ₦{job.amount.toLocaleString()}
                </p>
              </div>

              <div>
                {job.status === 'Pending' && (
                  <button
                    onClick={() =>
                      updateJobStatus(job.id, 'Accepted')
                    }
                  >
                    Accept Job
                  </button>
                )}

                {job.status === 'Accepted' && (
                  <button
                    onClick={() =>
                      updateJobStatus(job.id, 'Completed')
                    }
                  >
                    Mark Completed
                  </button>
                )}

                {job.status === 'Completed' && (
                  <span>Completed ✓</span>
                )}
              </div>

            </div>
          ))}

        </section>

      </main>
    </div>
  );
}

export default ArtisanDashboard;
