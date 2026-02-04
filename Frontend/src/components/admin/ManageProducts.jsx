import React, { useState, useEffect } from 'react';
import data from '../../../data';
import { toast } from 'react-toastify';

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);

  const fetchPs = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/products');
      const dbData = await res.json();
      setProducts(!dbData || dbData.length === 0 ? data : dbData);
    } catch (err) {
      console.error('Fetch failed, using local data:', err);
      setProducts(data);
    }
  };

  useEffect(() => {
    fetchPs(); // initial fetch
    const interval = setInterval(fetchPs, 2000); // fetch every 2 seconds

    return () => clearInterval(interval);
  }, []);

  const handleDeleteProduct = async (id) => {
    if (!id) return;
    try {
      await fetch(`http://localhost:5000/api/products/${id}`, { method: 'DELETE' });
      setProducts(products.filter((p) => p._id !== id));
      toast.info("Product Deleted Successfully");
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const getPid = (p) => p._id || p.title;

  const handleEditClick = (product) => {
    setEditingProduct({
      ...product,
      title: product.title || '',
      price: product.price || 0,
      discount: product.discount || 0,
      salePrice: product.salePrice || product.price,
      sale: product.sale || false,
      featured: product.featured || false,
    });
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditingProduct((prev) => {
      const updated = { ...prev, [name]: type === 'checkbox' ? checked : value };
      
      // Auto-calculate Sale Price based on Price and Discount %
      const price = parseFloat(updated.price) || 0;
      const discount = parseFloat(updated.discount) || 0;
      updated.salePrice = Math.round(price * (100 - discount) / 100);      
      
      return updated;
    });
  };

  const handleUpdateProduct = async () => {    
    try {
      const res = await fetch(`http://localhost:5000/api/products/${editingProduct._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingProduct),
      });

      if (!res.ok) throw new Error('Failed to update product');

      const updated = await res.json();
      setProducts((prev) => prev.map((p) => (p._id === updated._id ? updated : p)));
      setEditingProduct(null);
      toast.info("Product Updated Successfully");
    } catch (err) {
      console.error('❌ Update failed:', err);
    }
  };

  const isFromDB = products.length > 0 && products[0]._id;  

  return (
    <div className="p-4 pt-12">
      <h2 className="text-2xl text-center font-bold mb-6 text-[#9f6b4a]">Manage Products</h2>

      {/* 🖥️ Desktop Table View */}
      <div className="overflow-x-auto hidden md:block">
        <table className="min-w-full bg-white border rounded-lg">
          <thead className="bg-[#9f6b4a] text-white">
            <tr>
              <th className="py-3 px-4">#</th>
              <th className="py-3 px-4">Image</th>
              <th className="py-3 px-4">Title</th>
              <th className="py-3 px-4">Price</th>
              <th className="py-3 px-4">Discount %</th>
              <th className="py-3 px-4">Final Price</th>
              {isFromDB && <th className="py-3 px-4">Actions/Status</th>}
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => {
              const pId = getPid(product);
              const isEditing = editingProduct && getPid(editingProduct) === pId;

              return (
                <tr key={pId} className="border-t hover:bg-gray-50 transition">
                  <td className="p-4 text-center font-bold text-gray-500">{index + 1}</td>
                  <td className="p-4 text-center">
                    <img src={product.images?.[0]} className="w-16 h-16 object-cover rounded shadow-sm mx-auto" alt="" />
                  </td>
                  <td className="p-4">
                    {isEditing ? (
                      <input name="title" value={editingProduct.title} onChange={handleInputChange} className="border p-1 w-full rounded" />
                    ) : (
                      <span className="font-medium">{product.title}</span>
                    )}
                  </td>
                  <td className="p-4 text-center">
                    {isEditing ? (
                      <input name="price" type="number" value={editingProduct.price} onChange={handleInputChange} className="border p-1 w-20 rounded" />
                    ) : (
                      `₨ ${product.price}`
                    )}
                  </td>
                  <td className="p-4 text-center">
                    {isEditing ? (
                      <input name="discount" type="number" value={editingProduct.discount} onChange={handleInputChange} className="border p-1 w-16 rounded" />
                    ) : (
                      `${product.salePercent || 0}%`
                    )}
                  </td>
                  <td className="p-4 text-center font-bold text-green-700">
                    ₨ {isEditing ? editingProduct.salePrice : (product.salePrice || product.price)}
                  </td>

                  {isFromDB && (
                    <td className="p-4">
                      <div className="flex flex-col items-center gap-2">
                        {isEditing ? (
                          <>
                            <div className="flex gap-4 mb-1">
                              <label className="flex items-center text-xs">
                                <input type="checkbox" name="sale" checked={editingProduct.sale} onChange={handleInputChange} className="mr-1" /> Sale
                              </label>
                              <label className="flex items-center text-xs">
                                <input type="checkbox" name="featured" checked={editingProduct.featured} onChange={handleInputChange} className="mr-1" /> Featured
                              </label>
                            </div>
                            <div className="flex gap-2">
                              <button onClick={handleUpdateProduct} className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700">Save</button>
                              <button onClick={() => setEditingProduct(null)} className="bg-gray-500 text-white px-3 py-1 rounded text-sm hover:bg-gray-600">Cancel</button>
                            </div>
                          </>
                        ) : (
                          <div className="flex gap-2">
                            <button onClick={() => handleEditClick(product)} className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600">Edit</button>
                            <button onClick={() => handleDeleteProduct(product._id)} className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700">Delete</button>
                          </div>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* 📱 Mobile Card View */}
      <div className="block md:hidden space-y-4">
        {products.map((product) => {
          const pId = getPid(product);
          const isEditing = editingProduct && getPid(editingProduct) === pId;

          return (
            <div key={pId} className="border rounded-lg p-4 bg-white shadow-md">
              <div className="flex gap-4">
                <img src={product.images?.[0]} alt={product.title} className="w-24 h-24 object-cover rounded-md border" />
                <div className="flex-1 space-y-2">
                  {isEditing ? (
                    <div className="space-y-2">
                      <input name="title" value={editingProduct.title} onChange={handleInputChange} className="w-full border px-2 py-1 rounded text-sm" placeholder="Title" />
                      <div className="flex gap-2">
                        <div className="w-1/2">
                          <label className="text-[10px] uppercase text-gray-400">Price</label>
                          <input name="price" type="number" value={editingProduct.price} onChange={handleInputChange} className="w-full border px-2 py-1 rounded text-sm" />
                        </div>
                        <div className="w-1/2">
                          <label className="text-[10px] uppercase text-gray-400">Disc %</label>
                          <input name="discount" type="number" value={editingProduct.discount} onChange={handleInputChange} className="w-full border px-2 py-1 rounded text-sm" />
                        </div>
                      </div>
                      <div className="flex justify-between items-center py-1">
                         <label className="text-sm flex items-center"><input type="checkbox" name="sale" checked={editingProduct.sale} onChange={handleInputChange} className="mr-1" /> Sale</label>
                         <label className="text-sm flex items-center"><input type="checkbox" name="featured" checked={editingProduct.featured} onChange={handleInputChange} className="mr-1" /> Featured</label>
                      </div>
                      <p className="text-sm font-bold text-green-700">Final: ₨ {editingProduct.salePrice}</p>
                      <div className="flex gap-2 pt-1">
                        <button onClick={handleUpdateProduct} className="flex-1 bg-green-600 text-white py-2 rounded text-xs font-bold">SAVE</button>
                        <button onClick={() => setEditingProduct(null)} className="flex-1 bg-gray-400 text-white py-2 rounded text-xs font-bold">CANCEL</button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h3 className="font-bold text-[#9f6b4a] leading-tight">{product.title}</h3>
                      <div className="text-sm text-gray-600">
                        <p>Base: ₨ {product.price}</p>
                        <p className="text-green-700 font-bold">Final: ₨ {product.salePrice || product.price} ({product.discount || 0}%)</p>
                      </div>
                      <div className="flex gap-2 mt-1">
                        {product.sale && <span className="bg-orange-100 text-orange-700 text-[10px] px-2 py-0.5 rounded font-bold">SALE ON</span>}
                        {product.featured && <span className="bg-blue-100 text-blue-700 text-[10px] px-2 py-0.5 rounded font-bold">FEATURED</span>}
                      </div>
                      
                      {isFromDB && (
                        <div className="flex gap-2 mt-4">
                          <button onClick={() => handleEditClick(product)} className="flex-1 bg-blue-500 text-white py-1.5 rounded text-sm">Edit</button>
                          <button onClick={() => handleDeleteProduct(product._id)} className="flex-1 bg-red-600 text-white py-1.5 rounded text-sm">Delete</button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ManageProducts;