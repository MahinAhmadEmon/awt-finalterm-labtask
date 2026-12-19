


import { products } from "@/data/products";



export default function Home() {
  const totalProducts = products.length;
  const activeProducts = products.filter((product) => product.isActive).length;
  const totalStock = products.reduce((sum, product) => sum + product.stock, 0);

  return (
    <>
      <h1>Product Inventory</h1>
      <p>Manage all your products in one place</p>
      <p>Total products: {totalProducts}</p>
      <p>Active products: {activeProducts}</p>
      <p>Total stock: {totalStock}</p>
    </>
  )
}