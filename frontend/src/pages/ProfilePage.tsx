import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";

const availableSkills = [
  "JavaScript",
  "React",
  "Node",
  "HTML",
  "CSS",
  "MongoDB",
];

interface IQuizHistory {
  _id: string;
  questionSet: { title: string };
  score: number;
  total: number;
  submittedAt: string;
}

function ProfilePage() {
  const [quizHistory, setQuizHistory] = useState<IQuizHistory[]>([]);
  const defaultValues = {
    name: "",
    bio: "",
    email: "",
    skills: [],
    config: { mode: "view" },
  };

  const methods = useForm({ defaultValues });
  const { watch, reset, setValue, register, handleSubmit } = methods;

  const fetchProfile = () => {
    const accessToken = localStorage.getItem("accessToken");
    axios
      .get("http://localhost:3000/users/profile/me", {
        headers: { Authorization: `Bearer ${accessToken}` },
      })
      .then((response) => {
        reset({ ...response.data, config: { mode: "view" } });
      });
  };

  const fetchHistory = () => {
    const accessToken = localStorage.getItem("accessToken");
    axios
      .get("http://localhost:3000/users/profile/history", {
        headers: { Authorization: `Bearer ${accessToken}` },
      })
      .then((response) => {
        setQuizHistory(response.data);
      });
  };

  useEffect(() => {
    fetchProfile();
    fetchHistory();
  }, [reset]);

  const onUpdateHandler = async (formData) => {
    const accessToken = localStorage.getItem("accessToken");
    try {
      await axios.put("http://localhost:3000/users/profile", formData, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      alert("Profile updated successfully!");
      fetchProfile();
    } catch (error) {
      alert("Failed to update profile.");
    }
  };

  const data = watch();

  return (
    <div>
      <h1 className="page-title">My Profile</h1>
      <form onSubmit={handleSubmit(onUpdateHandler)}>
        {data.config.mode === "view" ? (
          <div className="profile-details">
            <p>
              <strong>Name:</strong> {data.name}
            </p>
            <p>
              <strong>Email:</strong> {data.email}
            </p>
            <p>
              <strong>Your Bio:</strong> {data.bio || "Not set"}
            </p>
            <p>
              <strong>Skills:</strong>{" "}
              {Array.isArray(data.skills) && data.skills.length > 0
                ? data.skills.join(", ")
                : "No skills listed"}
            </p>
            <button
              type="button"
              className="action-button"
              onClick={() => setValue("config.mode", "edit")}
            >
              Edit Profile
            </button>
          </div>
        ) : (
          <div className="profile-form">
            <input {...register("name")} />
            <input {...register("email")} />
            <textarea {...register("bio")} />
            <div className="skill-selector">
              {availableSkills.map((skill) => (
                <div key={skill} className="skill-option">
                  <input
                    type="checkbox"
                    id={skill}
                    value={skill}
                    {...register("skills")}
                  />
                  <label htmlFor={skill}>{skill}</label>
                </div>
              ))}
            </div>
            <div className="button-group">
              <button
                type="button"
                className="grey-button"
                onClick={fetchProfile}
              >
                Cancel
              </button>
              <button type="submit" className="action-button">
                Save Changes
              </button>
            </div>
          </div>
        )}
      </form>

      <div className="quiz-history">
        <h2 className="page-title" style={{ marginTop: "3rem" }}>
          Quiz History
        </h2>
        <table className="history-table">
          <thead>
            <tr>
              <th>Quiz Title</th>
              <th>Score</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {quizHistory.map((item) => (
              <tr key={item._id}>
                <td>{item.questionSet.title}</td>
                <td>
                  {item.score} / {item.total}
                </td>
                <td>{new Date(item.submittedAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProfilePage;
