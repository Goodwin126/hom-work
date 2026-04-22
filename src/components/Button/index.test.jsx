import Button from "./index";
import { render, screen, fireEvent } from "@testing-library/react";

const dataTestId = "test-id";

describe("<Button />", () => {
  describe("Snapshot tests", () => {
    it("should render successfully and match snapshot", () => {
      const { container } = render(<Button>Click me</Button>);
      expect(container).toMatchSnapshot();
    });
  });

  describe("Attributes tests", () => {
    it('should set type "button" by default', () => {
      render(<Button>Click me</Button>);
      // Используем getByRole для более надёжной проверки
      expect(screen.getByRole("button")).toHaveAttribute("type", "button");
    });

    // Дополнительно: проверяем, что текст отображается корректно
    it("should display the correct text", () => {
      render(<Button>Click me</Button>);
      expect(screen.getByRole("button")).toHaveTextContent("Click me");
    });
  });

  describe("Callbacks tests", () => {
    it("should call `onClick` prop", () => {
      const cb = jest.fn();

      render(
        <Button onClick={cb} dataTestId={dataTestId}>
          Click me
        </Button>,
      );

      fireEvent.click(screen.getByTestId(dataTestId));

      expect(cb).toBeCalledTimes(1);
    });
  });
});
