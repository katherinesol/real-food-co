// SearchBar tests - Handles search input

import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import SearchBar from "../components/SearchBar";

describe("SearchBar", () => {
  it("renders search input", () => {
    render(<SearchBar onSearch={() => {}} />);
    expect(screen.getByPlaceholderText("Search products...")).toBeInTheDocument();
  });

  it("calls onSearch when typing", () => {
    const mockOnSearch = vi.fn();
    render(<SearchBar onSearch={mockOnSearch} />);
    
    const input = screen.getByPlaceholderText("Search products...");
    fireEvent.change(input, { target: { value: "almond" } });
    
    expect(mockOnSearch).toHaveBeenCalledWith("almond");
  });
});