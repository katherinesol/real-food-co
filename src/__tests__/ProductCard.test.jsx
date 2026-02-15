// ProductCard tests - Displays product info

import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";
import ProductCard from "../components/ProductCard";

const mockProduct = {
  id: 1,
  name: "Peanut Butter Cup",
  brand: "Honey Mamas",
  price: 6.99,
  image: "https://test.com/image.jpg"
};

const renderCard = () => {
  render(
    <BrowserRouter>
      <ProductCard product={mockProduct} />
    </BrowserRouter>
  );
};

describe("ProductCard", () => {
  it("renders product name", () => {
    renderCard();
    expect(screen.getByText("Peanut Butter Cup")).toBeInTheDocument();
  });

  it("renders brand name", () => {
    renderCard();
    expect(screen.getByText("Honey Mamas")).toBeInTheDocument();
  });

  it("renders price", () => {
    renderCard();
    expect(screen.getByText("$6.99")).toBeInTheDocument();
  });

  it("renders view details link", () => {
    renderCard();
    expect(screen.getByText("View Details")).toBeInTheDocument();
  });
});