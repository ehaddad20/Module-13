import { screen } from "@testing-library/react";
import AdminPanel from "./AdminPanel";
import { loginAs, renderWithProviders } from "../test/utils";

describe("AdminPanel", () => {
  test("shows the admin tools to an admin", () => {
    loginAs("admin");

    renderWithProviders(<AdminPanel />);

    expect(screen.getByRole("heading", { name: "Admin Panel" })).toBeInTheDocument();
    expect(screen.getByText("Manage Users")).toBeInTheDocument();
    expect(screen.getByText("View Reports")).toBeInTheDocument();
    expect(screen.queryByText(/Access denied/)).not.toBeInTheDocument();
  });

  test("shows access denied to a student", () => {
    loginAs("student");

    renderWithProviders(<AdminPanel />);

    expect(screen.getByText("Access denied. Admins only.")).toBeInTheDocument();
    expect(screen.queryByText("Manage Users")).not.toBeInTheDocument();
  });
});
