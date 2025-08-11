import { rest } from "msw";
import { setupServer } from "msw/node";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, beforeEach, vi } from "vitest";
import TodoList from "./TodoList";

// MSW 핸들러 정의
const handlers = [
  rest.get("https://jsonplaceholder.typicode.com/todos", (req, res, ctx) => {
    const limit = req.url.searchParams.get("limit") || 5;
    const todos = Array.from({ length: limit }, (_, i) => ({
      id: i + 1,
      userId: 1,
      title: `Todo ${i + 1}`,
      completed: false,
    }));
    return res(ctx.status(200), ctx.json(todos));
  }),
];

// MSW 서버 설정
const server = setupServer(...handlers);

// 테스트 전후 MSW 서버 시작 및 종료
beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe("TodoList Component with MSW", () => {
  test("renders todos from the mocked API", async () => {
    render(<TodoList />);

    // 로딩 스피너 확인
    expect(screen.getByTestId("loading-spinner")).toBeInTheDocument();

    // Todos가 렌더링될 때까지 대기
    await waitFor(() =>
      expect(screen.getByTestId("todo-list")).toBeInTheDocument()
    );

    // Todos 확인
    const todoItems = screen.getAllByTestId(/todo-item-/);
    expect(todoItems).toHaveLength(5);
  });

  test("handles API error gracefully", async () => {
    // 에러 핸들러 설정
    server.use(
      rest.get(
        "https://jsonplaceholder.typicode.com/todos",
        (req, res, ctx) => {
          return res(
            ctx.status(500),
            ctx.json({ message: "Internal Server Error" })
          );
        }
      )
    );

    render(<TodoList />);

    // 로딩 스피너 확인
    expect(screen.getByTestId("loading-spinner")).toBeInTheDocument();

    // 에러 메시지가 렌더링될 때까지 대기
    await waitFor(() =>
      expect(screen.getByTestId("error-message")).toBeInTheDocument()
    );

    // 에러 메시지 확인
    expect(screen.getByText(/Error occurred/)).toBeInTheDocument();
  });
});
