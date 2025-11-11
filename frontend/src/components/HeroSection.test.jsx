import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import HeroSection from "./HeroSection";

describe("HeroSection", () => {
  test("renders CTA button and hero image", () => {
    render(
      <MemoryRouter>
        <HeroSection />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("button", { name: /check health/i })
    ).toBeInTheDocument();

    expect(
      screen.getByAltText(/heart care specialist/i)
    ).toBeInTheDocument();
  });
});
