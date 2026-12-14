import { screen } from "@testing-library/react";
import Profile from "./Profile";
import { loginAs, mockFetch, renderWithProviders } from "../test/utils";

describe("Profile", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test("shows the user info and the data from the API", async () => {
    loginAs("student");
    mockFetch({ message: "Protected profile data" });

    renderWithProviders(<Profile />);

    expect(screen.getByText("Name: Student User")).toBeInTheDocument();
    expect(screen.getByText("Role: student")).toBeInTheDocument();
    expect(await screen.findByText("Protected profile data")).toBeInTheDocument();
  });

  test("sends the token in the Authorization header", async () => {
    loginAs("admin");
    const fetchMock = mockFetch({ message: "Protected profile data" });

    renderWithProviders(<Profile />);

    await screen.findByText("Protected profile data");

    const [url, options] = fetchMock.mock.calls[0] as unknown as [
      string,
      RequestInit
    ];
    expect(url).toContain("/profile");
    expect(options.headers).toEqual({ Authorization: "Bearer admin-jwt-token" });
  });

  test("shows loading text before the data arrives", async () => {
    loginAs("student");
    mockFetch({ message: "Protected profile data" });

    renderWithProviders(<Profile />);

    expect(screen.getByText("Loading...")).toBeInTheDocument();

    // wait for the data so the test finishes cleanly
    expect(await screen.findByText("Protected profile data")).toBeInTheDocument();
  });

  test("shows an error when the API can not be reached", async () => {
    loginAs("student");
    vi.stubGlobal("fetch", vi.fn(() => Promise.reject(new Error("offline"))));

    renderWithProviders(<Profile />);

    expect(
      await screen.findByText("Could not reach the server.")
    ).toBeInTheDocument();
  });
});
