import { useEffect, useState } from 'react';

function Jobs() {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/opportunities')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to load opportunities');
        }
        return response.json();
      })
      .then((data) => {
        setOpportunities(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Unable to connect to backend.');
        setLoading(false);
      });
  }, []);

  return (
    <div className="jobs-container">
      <h1>Browse Opportunities</h1>
      <p>Explore internships and job opportunities</p>

      {loading && <p>Loading opportunities...</p>}
      {error && <p>{error}</p>}

      {opportunities.map((job) => (
        <div className="feature-card" key={job.id}>
          <h3>{job.title}</h3>
          <p>Company: {job.company}</p>
          <p>Location: {job.location}</p>
          <p>Type: Internship</p>
          <p>Deadline: To be announced</p>
        </div>
      ))}
    </div>
  );
}

export default Jobs;