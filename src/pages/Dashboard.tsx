import { useInventoryContext } from "../context/InventoryContext";
import type { Product } from "../types";

export default function Dashboard() {
  const { products } = useInventoryContext();

  const totalItems = products.length;

  const totalValue = products.reduce(
    (sum: number, p: Product) => sum + p.price * p.quantity,
    0
  );

  const outOfStock = products.filter((p: Product) => p.quantity === 0).length;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">📊 Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Items */}
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <p className="text-gray-500">จำนวนสินค้า</p>
          <h2 className="text-3xl font-bold mt-2">{totalItems}</h2>
        </div>

        {/* Total Value */}
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <p className="text-gray-500">มูลค่ารวม</p>
          <h2 className="text-3xl font-bold text-green-600 mt-2">
            {totalValue} บาท
          </h2>
        </div>

        {/* Out of Stock */}
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <p className="text-gray-500">สินค้าหมด</p>
          <h2 className="text-3xl font-bold text-red-500 mt-2">
            {outOfStock}
          </h2>
        </div>
      </div>
    </div>
  );
}