function MyApplications() {
  const applications = [
    {
      job: "Frontend Developer Intern",
      company: "TCS",
      status: "Under Review"
    },
    {
      job: "Data Analyst Intern",
      company: "Infosys",
      status: "Pending"
    },
    {
      job: "Python Developer Intern",
      company: "Wipro",
      status: "Shortlisted"
    }
  ];

  return (
    <div className="jobs-container">
      <h1>My Applications</h1>
      <p>Track your job and internship applications.</p>

      {applications.map((app, index) => (
        <div className="feature-card" key={index}>
          <h3>{app.job}</h3>
          <p>Company: {app.company}</p>
          <p>Status: {app.status}</p>
        </div>
      ))}
    </div>
  );
}

export default MyApplications;