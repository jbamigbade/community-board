import "./App.css";
import Card from "./components/Card";

function App() {
  const resources = [
    {
      title: "CodePath",
      description: "Industry-focused software engineering courses.",
      link: "https://www.codepath.org",
    },
    {
      title: "freeCodeCamp",
      description: "Learn web development through projects.",
      link: "https://www.freecodecamp.org",
    },
    {
      title: "MDN Web Docs",
      description: "Official web development documentation.",
      link: "https://developer.mozilla.org",
    },
    {
      title: "React",
      description: "Learn the React framework.",
      link: "https://react.dev",
    },
    {
      title: "GitHub",
      description: "Host and manage software projects.",
      link: "https://github.com",
    },
    {
      title: "LeetCode",
      description: "Practice coding interview problems.",
      link: "https://leetcode.com",
    },
    {
      title: "HackerRank",
      description: "Programming challenges and certifications.",
      link: "https://www.hackerrank.com",
    },
    {
      title: "Codecademy",
      description: "Interactive programming lessons.",
      link: "https://www.codecademy.com",
    },
    {
      title: "AWS Training",
      description: "Cloud computing learning resources.",
      link: "https://aws.amazon.com/training",
    },
    {
      title: "Google Cybersecurity",
      description: "Cybersecurity training and certificates.",
      link: "https://grow.google/certificates",
    },
  ];

  return (
    <div className="App">
      <h1>Tech Learning Community Board</h1>

      <p className="subtitle">
        Explore valuable resources for future software engineers.
      </p>

      <div className="card-container">
        {resources.map((resource, index) => (
          <Card
            key={index}
            title={resource.title}
            description={resource.description}
            link={resource.link}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
