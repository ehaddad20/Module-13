import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { loginAs, mockFetch, renderWithProviders } from "./test/utils";

describe("App navigation", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test("shows the home page at /", () => {
    renderWithProviders(<App />, "/");

    expect(
      screen.getByRole("heading", { name: "Authentication Demo" })
    ).toBeInTheDocument();
  });

  test("clicking the Login link opens the login page", async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />, "/");

    await user.click(screen.getByRole("link", { name: "Login" }));

    expect(screen.getByRole("heading", { name: "Login" })).toBeInTheDocument();
  });

  test("redirects a guest from /dashboard to the login page", () => {
    renderWithProviders(<App />, "/dashboard");

    expect(screen.getByRole("heading", { name: "Login" })).toBeInTheDocument();
    expect(screen.queryByText("Student Dashboard")).not.toBeInTheDocument();
  });

  test("redirects a guest from /admin to the login page", () => {
    renderWithProviders(<App />, "/admin");

    expect(screen.getByRole("heading", { name: "Login" })).toBeInTheDocument();
  });

  test("a logged in student can open the dashboard", () => {
    loginAs("student");

    renderWithProviders(<App />, "/dashboard");

    expect(screen.getByText("Student Dashboard")).toBeInTheDocument();
  });

  test("a logged in user can navigate to the profile page", async () => {
    const user = userEvent.setup();
    loginAs("student");
    mockFetch({ message: "Protected profile data" });

    renderWithProviders(<App />, "/dashboard");

    await user.click(screen.getByRole("link", { name: "Profile" }));

    expect(await screen.findByText("Protected profile data")).toBeInTheDocument();
  });

  test("a student who opens /admin sees access denied", () => {
    loginAs("student");

    renderWithProviders(<App />, "/admin");

    expect(screen.getByText("Access denied. Admins only.")).toBeInTheDocument();
  });

  test("an admin can open the admin panel from the navbar", async () => {
    const user = userEvent.setup();
    loginAs("admin");

    renderWithProviders(<App />, "/dashboard");

    await user.click(screen.getByRole("link", { name: "Admin Panel" }));

    expect(screen.getByRole("heading", { name: "Admin Panel" })).toBeInTheDocument();
    expect(screen.getByText("Manage Users")).toBeInTheDocument();
  });

  test("logging out from the navbar goes back to login", async () => {
    const user = userEvent.setup();
    loginAs("student");

    renderWithProviders(<App />, "/dashboard");

    await user.click(screen.getByRole("button", { name: "Logout" }));

    expect(screen.getByRole("heading", { name: "Login" })).toBeInTheDocument();
    expect(localStorage.getItem("token")).toBeNull();
  });
});
