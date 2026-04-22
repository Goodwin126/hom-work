import React from "react";
import { useUpdateTodoMutation } from "../../services/todo";

export const Todo = ({ todo }) => {
  const [updateTodo] = useUpdateTodoMutation();

  const { id, content, completed } = todo;

  const toggleTodoItem = () => {
    updateTodo({ id, content, completed: !completed });
  };
  return (
    <li onClick={toggleTodoItem}>
      <span>{todo.content}</span>
      {todo.completed ? " ✅" : " 👋"}
    </li>
  );
};
