import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../App";

export interface IListQuestionSet {
  _id: string;
  title: string;
  questionCount: number;
}

function ListQuestionSet() {
  const [questionSets, setQuestionSet] = useState<IListQuestionSet[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const navigate = useNavigate();
  const { roleState } = useContext(AuthContext);

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    axios
      .get("http://localhost:3000/api/questions/set/list", {
        headers: { Authorization: `Bearer ${accessToken}` },
      })
      .then((response) => {
        setQuestionSet(response?.data?.questionSet);
        setIsLoading(false);
      });
  }, []);

  if (isLoading) return <p>Loading...</p>;
  if (!questionSets.length) return <p>No question sets found.</p>;

  return (
    <div>
      <h1 className="page-title">Available Quizzes</h1>
      <ul className="item-list">
        {questionSets.map((question) => {
          const clickHandler = () => {
            if (roleState === "admin") {
              navigate(`/admin/questionset/view/${question._id}`);
            } else {
              navigate(`/questionset/${question._id}/attempt`);
            }
          };
          return (
            <li key={question._id} className="list-card">
              <div className="card-text">
                <strong>{question.title}</strong>
                <p>{question.questionCount} questions</p>
              </div>
              <button onClick={clickHandler} className="action-button">
                {roleState === "admin" ? "View/Manage" : "Take Quiz"}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default ListQuestionSet;
