// ProductForm tests - Add new product form

import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import ProductForm from "../components/ProductForm";
import { ProductContext } from "../context/ProductContext";

const renderForm = () => {
  render(
    <ProductContext.Provider value={{ addProduct: vi.fn() }}>
      <ProductForm />
    </ProductContext.Provider>
  );
};

describe("ProductForm", () => {
  it("renders form title", () => {
    renderForm();
    expect(screen.getByText("Add New Product")).toBeInTheDocument();
  });

  it("renders all input fields", () => {
    renderForm();
    expect(screen.getByLabelText("Product Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Brand")).toBeInTheDocument();
    expect(screen.getByLabelText("Description")).toBeInTheDocument();
    expect(screen.getByLabelText("Category")).toBeInTheDocument();
    expect(screen.getByLabelText("Price")).toBeInTheDocument();
    expect(screen.getByLabelText("Image URL")).toBeInTheDocument();
  });

  it("renders submit button", () => {
    renderForm();
    expect(screen.getByText("Add Product")).toBeInTheDocument();
  });
});