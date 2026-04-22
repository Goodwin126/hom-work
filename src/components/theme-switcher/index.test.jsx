import React from "react";
import { screen, fireEvent } from "@testing-library/react";
import { customRender } from "../../test.utils";
import { ThemeSwitcher } from "./index";
import { themes } from "../../contexts/theme";

describe("<ThemeSwitcher />", () => {
  it("should change theme by click", () => {
    customRender(<ThemeSwitcher />);

    const button = screen.getByText("Change Theme");

    expect(button).toBeInTheDocument();
    expect(button).toHaveStyle({
      color: themes.light.color,
      background: themes.light.background,
    });

    fireEvent.click(button);

    expect(button).toHaveStyle({
      color: themes.dark.color,
    });
  });
});
