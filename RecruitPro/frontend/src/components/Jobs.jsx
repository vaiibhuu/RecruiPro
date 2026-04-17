const jobs = [
  { id: 1, title: "Frontend Developer" },
  { id: 2, title: "Backend Developer" }
];

function Jobs() {
  return (
    <div>
      <h2>Jobs</h2>
      {jobs.map(job => (
        <div key={job.id}>
          <p>{job.title}</p>
          <button>Apply</button>
        </div>
      ))}
    </div>
  );
}

export default Jobs;