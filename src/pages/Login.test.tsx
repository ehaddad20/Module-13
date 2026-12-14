import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Login from "./Login";
import { AuthProvider } from "../context/AuthContext";
import { mockFetch } from "../test/utils";

// Login with a fake dashboard page so we can check the redirect
function renderLogin() {
  return render(
    <MemoryRouter initialEntries={["/login"]}>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<h1>Dashboard Page</h1>} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe("Login", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test("renders the login form", () => {
    renderLogin();

    expect(screen.getByRole("heading", { name: "Login" })).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Username")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Login" })).toBeInTheDocument();
  });

  test("updates input values as the user types", async () => {
    const user = userEvent.setup();
    renderLogin();

    const username = screen.getByPlaceholderText("Username");
    const password = screen.getByPlaceholderText("Password");

    await user.type(username, "student");
    await user.type(password, "password");

    expect(username).toHaveValue("student");
    expect(password).toHaveValue("password");
  });

  test("logs in, saves the token and goes to the dashboard", async () => {
    const user = userEvent.setup();
    const fetchMock = mockFetch({
      token: "student-jwt-token",
      role: "student",
      name: "Student User",
    });
    renderLogin();

    await user.type(screen.getByPlaceholderText("Username"), "student");
    await user.type(screen.getByPlaceholderText("Password"), "password");
    await user.click(screen.getByRole("button", { name: "Login" }));

    expect(
      await screen.findByRole("heading", { name: "Dashboard Page" })
    ).toBeInTheDocument();

    expect(localStorage.getItem("token")).toBe("student-jwt-token");
    expect(localStorage.getItem("role")).toBe("student");

    // the form data was sent to the login endpoint
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, options] = fetchMock.mock.calls[0] as unknown as [
      string,
      RequestInit
    ];
    expect(url).toContain("/login");
    expect(options.method).toBe("POST");
    expect(options.body).toBe(
      JSON.stringify({ username: "student", password: "password" })
    );
  });

  test("shows the error message for wrong credentials", async () => {
    const user = userEvent.setup();
    mockFetch({ message: "Invalid credentials" }, false);
    renderLogin();

    await user.type(screen.getByPlaceholderText("Username"), "wrong");
    await user.type(screen.getByPlaceholderText("Password"), "wrong");
    await user.click(screen.getByRole("button", { name: "Login" }));

    expect(await screen.findByText("Invalid credentials")).toBeInTheDocument();
    expect(localStorage.getItem("token")).toBeNull();
    expect(
      screen.queryByRole("heading", { name: "Dashboard Page" })
    ).not.toBeInTheDocument();
  });

  test("shows a fallback message when the error has no text", async () => {
    const user = userEvent.setup();
    mockFetch({}, false);
    renderLogin();

    await user.click(screen.getByRole("button", { name: "Login" }));

    expect(await screen.findByText("Login failed.")).toBeInTheDocument();
  });

  test("shows an error when the server can not be reached", async () => {
    const user = userEvent.setup();
    vi.stubGlobal("fetch", vi.fn(() => Promise.reject(new Error("offline"))));
    renderLogin();

    await user.click(screen.getByRole("button", { name: "Login" }));

    await waitFor(() => {
      expect(
        screen.getByText("Could not reach the server.")
      ).toBeInTheDocument();
    });
  });
});
