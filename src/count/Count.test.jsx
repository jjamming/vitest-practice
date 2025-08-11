import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import Count from "./Count";

describe("Count 컴포넌트", () => {
  beforeEach(() => {
    render(<Count />);
  });

  describe("초기 렌더링", () => {
    it("카운터 제목이 렌더링되는지 확인", () => {
      expect(screen.getByText("🌈 Counter App")).toBeInTheDocument();
    });

    it("초기 카운트 값이 0인지 확인", () => {
      const countValue = screen.getByTestId("count-value");
      expect(countValue).toHaveTextContent("0");
    });

    it("Current Count 레이블이 표시되는지 확인", () => {
      expect(screen.getByText("Current Count:")).toBeInTheDocument();
    });

    it("초기 상태 메시지가 표시되는지 확인", () => {
      expect(screen.getByText("🎯 Starting point!")).toBeInTheDocument();
    });
  });

  describe("버튼 존재 확인", () => {
    it("증가 버튼이 존재하는지 확인", () => {
      const incrementBtn = screen.getByTestId("increment-btn");
      expect(incrementBtn).toBeInTheDocument();
      expect(incrementBtn).toHaveTextContent("➕ Increase");
    });

    it("감소 버튼이 존재하는지 확인", () => {
      const decrementBtn = screen.getByTestId("decrement-btn");
      expect(decrementBtn).toBeInTheDocument();
      expect(decrementBtn).toHaveTextContent("➖ Decrease");
    });

    it("리셋 버튼이 존재하는지 확인", () => {
      const resetBtn = screen.getByTestId("reset-btn");
      expect(resetBtn).toBeInTheDocument();
      expect(resetBtn).toHaveTextContent("🔄 Reset");
    });
  });

  describe("증가 기능", () => {
    it("증가 버튼 클릭 시 카운트가 1 증가하는지 확인", () => {
      const incrementBtn = screen.getByTestId("increment-btn");
      const countValue = screen.getByTestId("count-value");

      fireEvent.click(incrementBtn);

      expect(countValue).toHaveTextContent("1");
    });

    it("증가 버튼을 여러 번 클릭 시 카운트가 누적되는지 확인", () => {
      const incrementBtn = screen.getByTestId("increment-btn");
      const countValue = screen.getByTestId("count-value");

      fireEvent.click(incrementBtn);
      fireEvent.click(incrementBtn);
      fireEvent.click(incrementBtn);

      expect(countValue).toHaveTextContent("3");
    });

    it("양수일 때 적절한 상태 메시지가 표시되는지 확인", () => {
      const incrementBtn = screen.getByTestId("increment-btn");

      fireEvent.click(incrementBtn);
      expect(screen.getByText("🚀 1 step forward!")).toBeInTheDocument();

      fireEvent.click(incrementBtn);
      expect(screen.getByText("🚀 2 steps forward!")).toBeInTheDocument();
    });
  });

  describe("감소 기능", () => {
    it("감소 버튼 클릭 시 카운트가 1 감소하는지 확인", () => {
      const decrementBtn = screen.getByTestId("decrement-btn");
      const countValue = screen.getByTestId("count-value");

      fireEvent.click(decrementBtn);

      expect(countValue).toHaveTextContent("-1");
    });

    it("감소 버튼을 여러 번 클릭 시 카운트가 누적되는지 확인", () => {
      const decrementBtn = screen.getByTestId("decrement-btn");
      const countValue = screen.getByTestId("count-value");

      fireEvent.click(decrementBtn);
      fireEvent.click(decrementBtn);
      fireEvent.click(decrementBtn);

      expect(countValue).toHaveTextContent("-3");
    });

    it("음수일 때 적절한 상태 메시지가 표시되는지 확인", () => {
      const decrementBtn = screen.getByTestId("decrement-btn");

      fireEvent.click(decrementBtn);
      expect(screen.getByText("⬇️ 1 step backward!")).toBeInTheDocument();

      fireEvent.click(decrementBtn);
      expect(screen.getByText("⬇️ 2 steps backward!")).toBeInTheDocument();
    });
  });

  describe("리셋 기능", () => {
    it("양수에서 리셋 버튼 클릭 시 0으로 돌아가는지 확인", () => {
      const incrementBtn = screen.getByTestId("increment-btn");
      const resetBtn = screen.getByTestId("reset-btn");
      const countValue = screen.getByTestId("count-value");

      // 카운트를 5로 증가
      for (let i = 0; i < 5; i++) {
        fireEvent.click(incrementBtn);
      }
      expect(countValue).toHaveTextContent("5");

      // 리셋
      fireEvent.click(resetBtn);
      expect(countValue).toHaveTextContent("0");
      expect(screen.getByText("🎯 Starting point!")).toBeInTheDocument();
    });

    it("음수에서 리셋 버튼 클릭 시 0으로 돌아가는지 확인", () => {
      const decrementBtn = screen.getByTestId("decrement-btn");
      const resetBtn = screen.getByTestId("reset-btn");
      const countValue = screen.getByTestId("count-value");

      // 카운트를 -3으로 감소
      for (let i = 0; i < 3; i++) {
        fireEvent.click(decrementBtn);
      }
      expect(countValue).toHaveTextContent("-3");

      // 리셋
      fireEvent.click(resetBtn);
      expect(countValue).toHaveTextContent("0");
      expect(screen.getByText("🎯 Starting point!")).toBeInTheDocument();
    });
  });

  describe("복합 동작 테스트", () => {
    it("증가 후 감소가 올바르게 동작하는지 확인", () => {
      const incrementBtn = screen.getByTestId("increment-btn");
      const decrementBtn = screen.getByTestId("decrement-btn");
      const countValue = screen.getByTestId("count-value");

      // 3 증가
      fireEvent.click(incrementBtn);
      fireEvent.click(incrementBtn);
      fireEvent.click(incrementBtn);
      expect(countValue).toHaveTextContent("3");

      // 2 감소
      fireEvent.click(decrementBtn);
      fireEvent.click(decrementBtn);
      expect(countValue).toHaveTextContent("1");
    });

    it("0을 거쳐서 음수로 가는 동작이 올바른지 확인", () => {
      const incrementBtn = screen.getByTestId("increment-btn");
      const decrementBtn = screen.getByTestId("decrement-btn");
      const countValue = screen.getByTestId("count-value");

      // 2 증가
      fireEvent.click(incrementBtn);
      fireEvent.click(incrementBtn);
      expect(countValue).toHaveTextContent("2");

      // 5 감소 (2 -> 1 -> 0 -> -1 -> -2 -> -3)
      for (let i = 0; i < 5; i++) {
        fireEvent.click(decrementBtn);
      }
      expect(countValue).toHaveTextContent("-3");
      expect(screen.getByText("⬇️ 3 steps backward!")).toBeInTheDocument();
    });
  });

  describe("접근성 테스트", () => {
    it("모든 버튼이 적절한 텍스트를 가지고 있는지 확인", () => {
      expect(
        screen.getByRole("button", { name: /increase/i })
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: /decrease/i })
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: /reset/i })
      ).toBeInTheDocument();
    });

    it("카운트 값이 적절한 test-id를 가지고 있는지 확인", () => {
      expect(screen.getByTestId("count-value")).toBeInTheDocument();
    });
  });
});
