function Jobs() {
  const opportunities = [
    {
      title: "Frontend Developer Intern",
      company: "Tata Consultancy Services (TCS)",
      type: "Internship",
      location: "Bengaluru",
      deadline: "Demo Listing"
    },
    {
      title: "Data Analyst Intern",
      company: "Infosys",
      type: "Internship",
      location: "Bhubaneswar",
      deadline: "Demo Listing"
    },
    {
      title: "Python Developer Intern",
      company: "Wipro",
      type: "Internship",
      location: "Hyderabad",
      deadline: "Demo Listing"
    },
    {
      title: "Java Developer Intern",
      company: "Accenture",
      type: "Internship",
      location: "Pune",
      deadline: "Demo Listing"
    },
    {
      title: "Web Developer Intern",
      company: "Cognizant",
      type: "Internship",
      location: "Chennai",
      deadline: "Demo Listing"
    }
  ];

  return (
    <div className="jobs-container">
      <h1>Browse Opportunities</h1>
      <p>Explore internships and job opportunities.</p>

      {opportunities.map((job, index) => (
        <div className="feature-card" key={index}>
          <h3>{job.title}</h3>
          <button onClick={() => window.location.href = '/opportunity-details'}>
  View Details
</button>
          <p>Company: {job.company}</p>
          <p>Type: {job.type}</p>
          <p>Location: {job.location}</p>
          <p>Deadline: {job.deadline}</p>
        </div>
      ))}
    </div>
  );
}

export default Jobs;