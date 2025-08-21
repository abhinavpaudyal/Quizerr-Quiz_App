const teamMembers = [
  {
    name: "Abhinav Paudyal",
    role: "Software Developer",
    bio: "Leads in the development efforts, ensuring smooth functionality and high-quality code.",
  },
  {
    name: "Aarshabh Paudyal",
    role: "UI/UX Designer",
    bio: "Designs user-friendly interfaces and creates an engaging experience for all users.",
  },
];

function AboutUsPage() {
  return (
    <div>
      <h1 className="page-title">About Our Platform</h1>

      <div className="about-section">
        <h2>Our Vision</h2>
        <p>
          We aim to revolutionize online quizzes by creating a dynamic platform
          where users can test their knowledge, track progress, and challenge
          themselves in an interactive environment.
        </p>
        <p>
          Built with cutting-edge technologies, our platform ensures speed,
          security, and scalability for an optimal learning experience.
        </p>
      </div>

      <div className="about-section">
        <h2>Meet Our Team</h2>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-member-card">
              <h3>{member.name}</h3>
              <p className="member-role">{member.role}</p>
              <p className="member-bio">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AboutUsPage;
