import { screen } from "@testing-library/react";
import Home from "./Home";
import { loginAs, renderWithProviders } from "../test/utils";

describe("Home", () => {
  test("renders welcome heading", () => {
    renderWithProviders(<Home />);

    expect(
      screen.getByRole("heading", { name: "Authentication Demo" })
    ).toBeInTheDocument();
    expect(screen.getByText("Welcome to the system.")).toBeInTheDocument();
  });

  test("shows a login link to guests", () => {
    renderWithProviders(<Home />);

    expect(
      screen.getByRole("link", { name: "Login to continue" })
    ).toHaveAttribute("href", "/login");
  });

  test("hides the login link when logged in", () => {
    loginAs("student");

    renderWithProviders(<Home />);

    expect(
      screen.queryByRole("link", { name: "Login to continue" })
    ).not.toBeInTheDocument();
  });
});
