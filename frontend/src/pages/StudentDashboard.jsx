function StudentDashboard() {
  return (
    <div className="dashboard-container">
      <h1>Welcome to Student Dashboard!</h1>

      <p>Manage your career journey with CareerBridge.</p>

      <div className="dashboard-cards">
        <div className="feature-card">
          <h3>My Profile</h3>
          <p>View and update your profile.</p>
        </div>

        <div className="feature-card">
          <h3>Browse Jobs</h3>
          <p>Explore internships and jobs.</p>
        </div>

        <div className="feature-card">
          <h3>My Applications</h3>
          <p>Track your job applications.</p>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;