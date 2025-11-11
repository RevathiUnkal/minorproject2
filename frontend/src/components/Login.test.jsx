import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Login from "./Login";

describe("Login", () => {
  test("renders form and updates inputs", async () => {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitBtn = screen.getByRole("button", { name: /login/i });

    await userEvent.type(emailInput, "test@example.com");
    await userEvent.type(passwordInput, "secret");

    expect(emailInput).toHaveValue("test@example.com");
    expect(passwordInput).toHaveValue("secret");
    expect(submitBtn).toBeInTheDocument();
  });
});
