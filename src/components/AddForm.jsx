import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import "./AddForm.css";
import useTask from "../store/taskStore";

const AddForm = () => {
  const { addTask, updateTask, editingTask, clearEditingTask } = useTask();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);

    if (editingTask) {
      updateTask({
        ...data,
        id: editingTask.id,
      });

      clearEditingTask();
    } else {
      addTask(data);
    
    }
      reset({
        title: "",
        priority: "",
        date: "",
        desc: "",
      });
  };

  useEffect(() => {
    if (editingTask) {
      reset(editingTask);
    }
  }, [editingTask]);
  return (
    <div className="form-section">
      <form className="task-form" onSubmit={handleSubmit(onSubmit)}>
        <div className="input-box">
          <input
            placeholder="Enter title"
            {...register("title", {
              required: { value: true, message: "*Title is mandatory" },
              minLength: {
                value: 5,
                message: "*Title must be atleast 5 chars",
              },
            })}
          />
          <p className="error-message">{errors.title?.message}</p>
        </div>

        <div className="input-box">
          {/* <input {...register("priority")} /> */}
          <select
            {...register("priority", {
              required: { value: true, message: "*Priority is mandatory" },
            })}
          >
            <option value="">Priority</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          <p className="error-message">{errors.priority?.message}</p>
        </div>

        <div className="input-box">
          <input
            type="date"
            {...register("date", {
              required: { value: true, message: "*Date is mandatory" },
            })}
          />
          <p className="error-message">{errors.date?.message}</p>
        </div>
        <div className="input-box">
          <textarea
            placeholder="Enter Description"
            {...register("desc", {
              required: { value: true, message: "*Description is mandatory" },
            })}
          />
          <p className="error-message">{errors.desc?.message}</p>
        </div>

        <button className="btn" type="submit">
          {editingTask ? "Update Task" : "Add Task"}
        </button>
      </form>
    </div>
  );
};

export default AddForm;
