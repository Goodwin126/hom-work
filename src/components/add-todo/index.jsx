import React, { useState } from "react";
import { styled } from "styled-components";
import { useAddTodoMutation } from "../../services/todo";

export const StyledEnter = styled.div`
  padding-top: 10px;
`;

export const AddTodo = () => {
  const [addTodo, { isLoading }] = useAddTodoMutation();
  const [value, setValue] = useState("");

  const onInputChange = (evt) => {
    setValue(evt.target.value);
  };

  const handelAddTodo = () => {
    addTodo({
      content: value,
      completed: false,
    });

    setValue("");
  };

  return (
    <StyledEnter>
      <input type="text" value={value} onChange={onInputChange} />
      <button className="add-todo" onClick={handelAddTodo} disabled={isLoading}>
        Добавить
      </button>
    </StyledEnter>
  );
};
