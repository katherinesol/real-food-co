// App tests - Renders routes and navigation

import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import App from "../App";
import { ProductProvider } from "../context/ProductContext";

// Mock fetch
beforeEach(() => {
  global.fetch = vi.fn((url) => {
    if (url.includes("products")) {
      return Promise.resolve({
        json: () => Promise.resolve([
          { id: 1, name: "Test Product", brand: "Test Brand", category: "Snacks", price: 5.99, image: "test.jpg", description: "Test desc" }
        ])
      });
    }
    if (url.includes("store_info")) {
      return Promise.resolve({
        json: () => Promise.resolve([
          { id: 1, name: "Real Food Co.", description: "Real Ingredients, Real Fuel", phone_number: "416-533-2278" }
        ])
      });
    }
  });
});

const renderApp = () => {
  render(
    <BrowserRouter>
      <ProductProvider>
        <App />
      </ProductProvider>
    </BrowserRouter>
  );
};

describe("App", () => {
  it("renders navbar with logo", () => {
    renderApp();
    expect(screen.getByText("Real Food Co.")).toBeInTheDocument();
  });

  it("renders navigation links", () => {
    renderApp();
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Shop")).toBeInTheDocument();
    expect(screen.getByText("Admin Portal")).toBeInTheDocument();
  });
});