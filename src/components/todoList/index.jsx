import { Todo } from "../todo";
import { styled } from "styled-components";
import { useGetAllTodosQuery } from "../../services/todo";

export const StyledUl = styled.ul`
  list-style-type: none;
  padding-left: 10px;
`;

export const TodoList = () => {
  const { data, error, isLoading } = useGetAllTodosQuery();
  const isEmptyList = !isLoading && !data?.length;

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error.message}</p>;
  }

  if (isEmptyList) {
    return <p>Not todos, yay!</p>;
  }

  return (
    <StyledUl>
      {data.map((item) => (
        <Todo key={item.id} todo={item} />
      ))}
    </StyledUl>
  );
};
