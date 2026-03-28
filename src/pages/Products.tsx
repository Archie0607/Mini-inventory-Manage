import { useState } from "react";
import { useInventoryContext } from "../context/InventoryContext";
import type { Product } from "../types";

export default function Products() {
  const { products, addProduct, updateQuantity, deleteProduct } =
    useInventoryContext();

  const [name, setName] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [qty, setQty] = useState<number>(0);
  const [search, setSearch] = useState("");

  const filtered = products.filter((p: Product) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = () => {
    if (!name) return;
    addProduct(name, price, qty);
    setName("");
    setPrice(0);
    setQty(0);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen space-y-6">
      <h1 className="text-3xl font-bold">📦 จัดการสินค้า</h1>

      {/* 🔍 Search */}
      <input
        className="border p-3 w-full rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        placeholder="🔍 ค้นหาสินค้า..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* ➕ Form เพิ่มสินค้า */}
      <div className="bg-white p-5 rounded-xl shadow space-y-4">
        <h2 className="text-lg font-semibold">➕ เพิ่มสินค้าใหม่</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* ชื่อสินค้า */}
          <div className="flex flex-col">
            <label className="text-sm text-gray-600 mb-1">ชื่อสินค้า</label>
            <input
              className="border p-2 rounded"
              placeholder=""
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* ราคา */}
          <div className="flex flex-col">
            <label className="text-sm text-gray-600 mb-1">ราคา (บาท)</label>
            <input
              type="number"
              className="border p-2 rounded"
              placeholder="เช่น 30000"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
            />
          </div>

          {/* จำนวน */}
          <div className="flex flex-col">
            <label className="text-sm text-gray-600 mb-1">จำนวน</label>
            <input
              type="number"
              className="border p-2 rounded"
              placeholder="เช่น 10"
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
            />
          </div>
        </div>

        <button
          onClick={handleAdd}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg shadow"
        >
          เพิ่มสินค้า
        </button>
      </div>

      {/* 📦 List สินค้า */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p: Product) => (
          <div
            key={p.id}
            className={`p-5 rounded-2xl shadow transition hover:shadow-lg ${
              p.quantity === 0 ? "bg-red-50" : "bg-white"
            }`}
          >
            <h2 className="text-lg font-bold">{p.name}</h2>
            <p className="text-gray-600">ราคา: {p.price} บาท</p>
            <p className="text-gray-600">จำนวน: {p.quantity}</p>

            {p.quantity === 0 && (
              <span className="text-red-500 text-sm font-semibold">
                ⚠ สินค้าหมด
              </span>
            )}

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => updateQuantity(p.id, 1)}
                className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg"
              >
                +
              </button>

              <button
                onClick={() => updateQuantity(p.id, -1)}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg"
              >
                -
              </button>

              <button
                onClick={() => deleteProduct(p.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
              >
                ลบ
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}