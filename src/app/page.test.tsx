import HomePage from "./page";
import { renderWithProviders, screen } from "@/test/utils";

describe("HomePage", () => {
  it("renders heading and buttons", () => {
    renderWithProviders(<HomePage />);
    expect(
      screen.getByRole("heading", { name: /next\.js \+ tailwind \+ shadcn\/ui/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /primary/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /secondary/i })).toBeInTheDocument();
  });
});