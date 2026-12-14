import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Navbar from "./Navbar";
import { loginAs, renderWithProviders } from "../test/utils";

describe("Navbar", () => {
  test("shows Home and Login links to guests", () => {
    renderWithProviders(<Navbar />);

    expect(screen.getByText("Student Portal")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Login" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Dashboard" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Logout" })).not.toBeInTheDocument();
  });

  test("shows Dashboard, Profile and Logout to a student", () => {
    loginAs("student");

    renderWithProviders(<Navbar />);

    expect(screen.getByRole("link", { name: "Dashboard" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Profile" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Logout" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Login" })).not.toBeInTheDocument();
  });

  test("hides the Admin Panel link from a student", () => {
    loginAs("student");

    renderWithProviders(<Navbar />);

    expect(screen.queryByRole("link", { name: "Admin Panel" })).not.toBeInTheDocument();
  });

  test("shows the Admin Panel link to an admin", () => {
    loginAs("admin");

    renderWithProviders(<Navbar />);

    expect(screen.getByRole("link", { name: "Admin Panel" })).toHaveAttribute(
      "href",
      "/admin"
    );
  });

  test("logout clears the saved login and shows the guest links", async () => {
    const user = userEvent.setup();
    loginAs("admin");

    renderWithProviders(<Navbar />);

    await user.click(screen.getByRole("button", { name: "Logout" }));

    expect(localStorage.getItem("token")).toBeNull();
    expect(localStorage.getItem("role")).toBeNull();
    expect(screen.getByRole("link", { name: "Login" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Logout" })).not.toBeInTheDocument();
  });
});
