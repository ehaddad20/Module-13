import { screen } from "@testing-library/react";
import Dashboard from "./Dashboard";
import { loginAs, renderWithProviders } from "../test/utils";

describe("Dashboard", () => {
  test("shows the student dashboard for a student", () => {
    loginAs("student");

    renderWithProviders(<Dashboard />);

    expect(
      screen.getByRole("heading", { name: "Welcome Student User" })
    ).toBeInTheDocument();
    expect(screen.getByText("Role: student")).toBeInTheDocument();
    expect(screen.getByText("Student Dashboard")).toBeInTheDocument();
    expect(screen.getByText("View Courses")).toBeInTheDocument();
    expect(screen.getByText("View Grades")).toBeInTheDocument();
  });

  test("does not show admin content to a student", () => {
    loginAs("student");

    renderWithProviders(<Dashboard />);

    expect(screen.queryByText("Admin Dashboard")).not.toBeInTheDocument();
    expect(screen.queryByText("Manage Users")).not.toBeInTheDocument();
    expect(screen.queryByText("View Reports")).not.toBeInTheDocument();
  });

  test("shows the admin dashboard for an admin", () => {
    loginAs("admin");

    renderWithProviders(<Dashboard />);

    expect(
      screen.getByRole("heading", { name: "Welcome Admin User" })
    ).toBeInTheDocument();
    expect(screen.getByText("Admin Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Manage Users")).toBeInTheDocument();
    expect(screen.getByText("View Reports")).toBeInTheDocument();
  });

  test("does not show student content to an admin", () => {
    loginAs("admin");

    renderWithProviders(<Dashboard />);

    expect(screen.queryByText("Student Dashboard")).not.toBeInTheDocument();
    expect(screen.queryByText("View Courses")).not.toBeInTheDocument();
    expect(screen.queryByText("View Grades")).not.toBeInTheDocument();
  });
});
