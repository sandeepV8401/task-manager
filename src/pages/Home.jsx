import React from "react";
import AddForm from "../components/AddForm";
import Card from "../components/Card";
import "./Home.css";
import useTask from "../store/taskStore";

const Home = () => {
  const { tasks } = useTask();
  return (
    <>
      <div className="form-wrapper">
        <AddForm />
      </div>
      <div className="card-wrapper">
        {tasks.length === 0 ? (
          <div className="empty-state">
            <h2>No Tasks Yet</h2>
            <p>
              Click the <strong>Add</strong> button to create your first task.
            </p>
          </div>
        ) : (
          tasks.map((task) => <Card key={task.id} data={task} />)
        )}
      </div>
    </>
  );
};

export default Home;
