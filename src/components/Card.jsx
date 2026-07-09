import React from "react";
import "./Card.css";
import useTask from "../store/taskStore";

const Card = ({data}) => {
  const { deleteTask, setEditingTask } = useTask();
  return (
    <div className="task-card">
      <h3>{data.title}</h3>

      <p>{data.desc}</p>

      <span>{data.priority}</span>

      <p>{data.date}</p>

      <div className="card-actions">
        <button onClick={() => setEditingTask(data)}>Edit</button>
        <button onClick={() => deleteTask(data.id)}>Delete</button>
      </div>
    </div>
  );
};

export default Card;
