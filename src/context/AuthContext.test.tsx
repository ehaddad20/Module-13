import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useAuth } from "./AuthContext";
import { loginAs, renderWithProviders } from "../test/utils";

// small component that shows and changes the auth state
function AuthDemo() {
  const { token, role, name, login, logout } = useAuth();

  return (
    <div>
      <p>Token: {token ?? "none"}</p>
      <p>Role: {role ?? "none"}</p>
      <p>Name: {name ?? "none"}</p>
      <button onClick={() => login("abc", "admin", "Test Admin")}>Log in</button>
      <button onClick={logout}>Log out</button>
    </div>
  );
}

describe("AuthContext", () => {
  test("starts logged out when nothing is saved", () => {
    renderWithProviders(<AuthDemo />);

    expect(screen.getByText("Token: none")).toBeInTheDocument();
    expect(screen.getByText("Role: none")).toBeInTheDocument();
  });

  test("login updates the state and saves it", async () => {
    const user = userEvent.setup();
    renderWithProviders(<AuthDemo />);

    await user.click(screen.getByRole("button", { name: "Log in" }));

    expect(screen.getByText("Token: abc")).toBeInTheDocument();
    expect(screen.getByText("Role: admin")).toBeInTheDocument();
    expect(screen.getByText("Name: Test Admin")).toBeInTheDocument();
    expect(localStorage.getItem("token")).toBe("abc");
  });

  test("restores the login from localStorage (login persistence)", () => {
    loginAs("student");

    renderWithProviders(<AuthDemo />);

    expect(screen.getByText("Token: student-jwt-token")).toBeInTheDocument();
    expect(screen.getByText("Name: Student User")).toBeInTheDocument();
  });

  test("logout clears the state and the saved login", async () => {
    const user = userEvent.setup();
    loginAs("student");

    renderWithProviders(<AuthDemo />);

    await user.click(screen.getByRole("button", { name: "Log out" }));

    expect(screen.getByText("Token: none")).toBeInTheDocument();
    expect(localStorage.getItem("token")).toBeNull();
    expect(localStorage.getItem("name")).toBeNull();
  });
});
