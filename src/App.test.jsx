import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import App from "./App";

describe("App 컴포넌트", () => {
  it("Hello World 텍스트가 렌더링되는지 확인", () => {
    render(<App />);

    expect(screen.getByText("Hello World")).toBeInTheDocument();
  });

  it("설명 텍스트가 렌더링되는지 확인", () => {
    render(<App />);

    const descriptionElement = screen.getByText("React + Vitest 테스트 환경");
    expect(descriptionElement).toBeInTheDocument();
  });

  it("버튼이 존재하고 클릭할 수 있는지 확인", () => {
    // alert 모킹
    window.alert = vi.fn();

    render(<App />);

    const buttonElement = screen.getByText("클릭해보세요");
    expect(buttonElement).toBeInTheDocument();

    // 버튼 클릭
    fireEvent.click(buttonElement);

    // alert가 호출되었는지 확인
    expect(window.alert).toHaveBeenCalledWith("Hello!");
  });

  it("h1 태그가 올바른 텍스트를 포함하는지 확인", () => {
    render(<App />);

    const headingElement = screen.getByRole("heading", { level: 1 });
    expect(headingElement).toHaveTextContent("Hello World");
  });

  it("App-header 클래스를 가진 헤더가 존재하는지 확인", () => {
    render(<App />);

    const headerElement = screen.getByRole("banner");
    expect(headerElement).toHaveClass("App-header");
  });
});
