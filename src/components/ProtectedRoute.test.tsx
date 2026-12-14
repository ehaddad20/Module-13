import { screen } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import { loginAs, renderWithProviders } from "../test/utils";

function renderRoutes() {
  return renderWithProviders(
    <Routes>
      <Route path="/login" element={<h1>Login Page</h1>} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <h1>Dashboard</h1>
          </ProtectedRoute>
        }
      />
    </Routes>,
    "/dashboard"
  );
}

describe("ProtectedRoute", () => {
  test("renders children when authenticated", () => {
    loginAs("student");

    renderRoutes();

    expect(screen.getByRole("heading", { name: "Dashboard" })).toBeInTheDocument();
  });

  test("redirects to login when there is no token", () => {
    renderRoutes();

    expect(screen.getByRole("heading", { name: "Login Page" })).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Dashboard" })
    ).not.toBeInTheDocument();
  });
});
