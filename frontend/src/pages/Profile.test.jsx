import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Profile from "./Profile";

// Mock useNavigate
const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
global.localStorage = localStorageMock;

describe("Profile", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders loading when userInfo is not available", () => {
    localStorageMock.getItem.mockReturnValue(null);

    render(
      <MemoryRouter>
        <Profile />
      </MemoryRouter>
    );

    expect(screen.getByText("Loading...")).toBeInTheDocument();
    expect(mockNavigate).toHaveBeenCalledWith("/login");
  });

  test("renders user info when userInfo is available", () => {
    const userInfo = { name: "John Doe", email: "john@example.com", user: { firstName: "John", lastName: "Doe", email: "john@example.com" } };
    localStorageMock.getItem.mockReturnValue(JSON.stringify(userInfo));

    render(
      <MemoryRouter>
        <Profile />
      </MemoryRouter>
    );

    expect(screen.getByText("Profile")).toBeInTheDocument();
    expect(screen.getByText("john@example.com")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /logout/i })).toBeInTheDocument();
  });

  test("handles logout correctly", async () => {
    const userInfo = { name: "John Doe", email: "john@example.com" };
    localStorageMock.getItem.mockReturnValue(JSON.stringify(userInfo));

    render(
      <MemoryRouter>
        <Profile />
      </MemoryRouter>
    );

    const logoutButton = screen.getByRole("button", { name: /logout/i });
    await userEvent.click(logoutButton);

    expect(localStorageMock.removeItem).toHaveBeenCalledWith("userInfo");
    expect(mockNavigate).toHaveBeenCalledWith("/");
  });

  test("displays N/A when user info fields are missing", () => {
    const userInfo = {};
    localStorageMock.getItem.mockReturnValue(JSON.stringify(userInfo));

    render(
      <MemoryRouter>
        <Profile />
      </MemoryRouter>
    );

    expect(screen.getByText("N/A")).toBeInTheDocument();
  });
});
