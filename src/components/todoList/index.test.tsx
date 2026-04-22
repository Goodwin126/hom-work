import React from "react";
import { BASE_API_URL } from "../../services/todo";
import { setupApiStore } from "../../test.utils";
import { TodoList } from "./index";
import { render, screen } from "@testing-library/react";
import { rest } from "msw";
import { setupServer } from "msw/node";
import { todoApi } from "../../services/todo";

// Прописываем эндпоинты, которые хотим замокировать
export const handlers = [
  rest.get(`${BASE_API_URL}/todos`, (req, res, ctx) => {
    return res(
      ctx.json([{ completed: false, id: "1", content: "My first todo" }]),
    );
  }),
];

// Готовим моковый сервер
const server = setupServer(...handlers);

//Мокируем api store
const storeRef = setupApiStore(todoApi);

describe("TodoList feature", () => {
  // Поднимаем тестовый сервер перед запуском тестов
  beforeAll(() => server.listen());

  // Чистим обработчики и store между тестами
  afterEach(() => {
    server.resetHandlers();
  });

  // Отрубаем сервер после выполнения тестов
  afterAll(() => server.close());

  it("should show requested data", async () => {
    render(<TodoList />, { wrapper: storeRef.wrapper });

    // Проверяем начальное состояние компонента
    screen.getByText("Loading...");

    // Ждём ответа от сервера. Как только он придёт,
    // отрисуется пункт списка
    expect(await screen.findByText(/My first todo/i)).toBeInTheDocument();
    expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
  });
});
