import { screen } from "@testing-library/react";
import RoleGuard from "./RoleGuard";
import { loginAs, renderWithProviders } from "../test/utils";

describe("RoleGuard", () => {
  test("shows content for admin", () => {
    loginAs("admin");

    renderWithProviders(
      <RoleGuard roleRequired="admin">
        <p>Admin Panel</p>
      </RoleGuard>
    );

    expect(screen.getByText("Admin Panel")).toBeInTheDocument();
  });

  test("hides admin content from a student", () => {
    loginAs("student");

    renderWithProviders(
      <RoleGuard roleRequired="admin">
        <p>Admin Panel</p>
      </RoleGuard>
    );

    expect(screen.queryByText("Admin Panel")).not.toBeInTheDocument();
  });

  test("hides content when nobody is logged in", () => {
    renderWithProviders(
      <RoleGuard roleRequired="student">
        <p>Student Content</p>
      </RoleGuard>
    );

    expect(screen.queryByText("Student Content")).not.toBeInTheDocument();
  });
});
