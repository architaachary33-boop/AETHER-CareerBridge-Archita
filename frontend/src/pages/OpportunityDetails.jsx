function OpportunityDetails() {
  return (
    <div className="jobs-container">
      <h1>Opportunity Details</h1>

      <div className="feature-card">
        <h2>Frontend Developer Intern</h2>

        <p><strong>Company:</strong> Tata Consultancy Services (TCS)</p>
        <p><strong>Job Type:</strong> Internship</p>
        <p><strong>Location:</strong> Bengaluru</p>
        <p><strong>Duration:</strong> 3 Months</p>
        <p><strong>Eligibility:</strong> BCA / MCA Students</p>
        <p><strong>Skills Required:</strong> HTML, CSS, JavaScript, React</p>
        <p><strong>Deadline:</strong> To be announced</p>

        <h3>About the Opportunity</h3>
        <p>
          This is a sample internship opportunity for students
          interested in frontend development. Students can
          improve their technical skills through practical work.
        </p>

        <button onClick={() => alert("Application feature coming soon!")}>
          Apply Now
        </button>
      </div>
    </div>
  );
}

export default OpportunityDetails;