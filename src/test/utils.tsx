import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";

// puts a saved login in localStorage, the same way the app does after login
export function loginAs(role: "student" | "admin") {
  const name = role === "admin" ? "Admin User" : "Student User";

  localStorage.setItem("token", `${role}-jwt-token`);
  localStorage.setItem("role", role);
  localStorage.setItem("name", name);
}

// renders a component with the router and AuthProvider around it
export function renderWithProviders(ui: React.ReactElement, route = "/") {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <AuthProvider>{ui}</AuthProvider>
    </MemoryRouter>
  );
}

// fake fetch that returns the given json and status
export function mockFetch(data: unknown, ok = true) {
  const fetchMock = vi.fn(() =>
    Promise.resolve({
      ok,
      json: () => Promise.resolve(data),
    })
  );

  vi.stubGlobal("fetch", fetchMock);

  return fetchMock;
}
