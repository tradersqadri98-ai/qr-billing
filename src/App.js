import React from "react";
import {
  ShoppingCart,
  Trash2,
  Sparkles,
  PackageCheck,
} from "lucide-react";

export default function App() {

  const categories = {

    "Ceiling Section": {
      Expert: ["8ft", "10ft", "12ft"],
      "True Steel": ["8ft", "10ft", "12ft"],
      Golden: ["8ft", "10ft", "12ft"],
      Normal: ["8ft", "10ft", "12ft"],
    },

    Intermediate: {
      Expert: ["8ft", "10ft", "12ft"],
      "True Steel": ["8ft", "10ft", "12ft"],
      Golden: ["8ft", "10ft", "12ft"],
      Normal: ["8ft", "10ft", "12ft"],
    },

    Perimeter: {
      Expert: ["10ft", "12ft"],
      Golden: ["10ft", "12ft"],
    },

    "Gypsum Board": {
      Knauf: ["MR Board", "Standard Board"],
      USG: ["MR Board", "Standard Board"],
    },

  };

  const [selectedCategory, setSelectedCategory] = React.useState("");
  const [selectedBrand, setSelectedBrand] = React.useState("");
  const [selectedSize, setSelectedSize] = React.useState("");
  const [quantity, setQuantity] = React.useState(1);

  const [customerName, setCustomerName] = React.useState("");
  const [mobile, setMobile] = React.useState("");
  const [destination, setDestination] = React.useState("");
  const [vehicleNumber, setVehicleNumber] = React.useState("");

  const [cart, setCart] = React.useState([]);
  const [submitted, setSubmitted] = React.useState(false);

  const brands =
    selectedCategory && categories[selectedCategory]
      ? Object.keys(categories[selectedCategory])
      : [];

  const sizes =
    selectedCategory &&
    selectedBrand &&
    categories[selectedCategory]?.[selectedBrand]
      ? categories[selectedCategory][selectedBrand]
      : [];

  const addToCart = () => {

    if (!selectedCategory || !selectedBrand || !selectedSize) {
      alert("Select all fields");
      return;
    }

    const item = {
      category: selectedCategory,
      brand: selectedBrand,
      size: selectedSize,
      quantity,
    };

    setCart([...cart, item]);

    setSelectedCategory("");
    setSelectedBrand("");
    setSelectedSize("");
    setQuantity(1);
  };

  const removeItem = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const submitOrder = () => {

    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    const orderData = {
      customerName,
      mobile,
      destination,
      vehicleNumber,
      items: cart,
      createdAt: new Date().toISOString(),
    };

    console.log(orderData);

    setSubmitted(true);

    setCart([]);
  };

  return (

    <div className="min-h-screen bg-black text-white overflow-hidden relative">

      {/* BACKGROUND GLOWS */}

      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/20 blur-3xl rounded-full"></div>

      <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-500/20 blur-3xl rounded-full"></div>

      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500/20 blur-3xl rounded-full"></div>

      {/* MAIN */}

      <div className="relative z-10 max-w-7xl mx-auto p-6">

        <div className="bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[40px] p-8 shadow-2xl">

          {/* HEADER */}

          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">

            <div>

              <h1 className="text-6xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
                Qadri Smart Billing Portal
              </h1>

              <p className="text-gray-300 mt-4 text-lg">
                Qadri traders QR Ordering & Smart Billing System
              </p>

            </div>

            <div className="bg-green-500/20 border border-green-500/30 px-6 py-4 rounded-3xl">

              <p className="text-green-300 text-sm">
                SYSTEM STATUS
              </p>

              <div className="flex items-center gap-2 mt-2">

                <Sparkles className="text-green-400" size={20} />

                <p className="font-bold text-green-400">
                  ONLINE
                </p>

              </div>

            </div>

          </div>

{/* CUSTOMER DETAILS */}

<div className="grid md:grid-cols-2 gap-6 mb-10">

  {/* CUSTOMER NAME */}

  <input
    type="text"
    placeholder="Customer Name"
    value={customerName}
    onChange={(e) => setCustomerName(e.target.value)}
    className="bg-slate-900/80 text-white border border-cyan-400/20 rounded-3xl p-5 outline-none text-lg"
  />

  {/* MOBILE */}

  <input
    type="text"
    placeholder="Mobile Number"
    value={mobile}
    onChange={(e) => setMobile(e.target.value)}
    className="bg-slate-900/80 text-white border border-blue-400/20 rounded-3xl p-5 outline-none text-lg"
  />

  {/* PLACE OF SUPPLY */}

  <input
    type="text"
    placeholder="Place of Supply"
    value={destination}
    onChange={(e) => setDestination(e.target.value)}
    className="bg-slate-900/80 text-white border border-purple-400/20 rounded-3xl p-5 outline-none text-lg"
  />

  {/* VEHICLE NUMBER */}

  <input
    type="text"
    placeholder="Vehicle Number"
    value={vehicleNumber}
    onChange={(e) => setVehicleNumber(e.target.value)}
    className="bg-slate-900/80 text-white border border-pink-400/20 rounded-3xl p-5 outline-none text-lg"
  />

</div>
          {/* PRODUCT SECTION */}

          <div className="grid md:grid-cols-4 gap-5 mb-8">

            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setSelectedBrand("");
                setSelectedSize("");
              }}
              className="bg-slate-900 text-white border border-cyan-400/20 rounded-3xl p-5"
            >

              <option value="">Category</option>

              {Object.keys(categories).map((cat) => (
                <option
                  key={cat}
                  value={cat}
                >
                  {cat}
                </option>
              ))}

            </select>

            <select
              value={selectedBrand}
              onChange={(e) => {
                setSelectedBrand(e.target.value);
                setSelectedSize("");
              }}
              className="bg-slate-900 text-white border border-cyan-400/20 rounded-3xl p-5"
            >

              <option value="">Brand</option>

              {brands.map((brand) => (
                <option
                  key={brand}
                  value={brand}
                >
                  {brand}
                </option>
              ))}

            </select>

            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="bg-slate-900 text-white border border-cyan-400/20 rounded-3xl p-5"
            >

              <option value="">Size / Type</option>

              {sizes.map((size) => (
                <option
                  key={size}
                  value={size}
                >
                  {size}
                </option>
              ))}

            </select>

            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="bg-slate-900 text-white border border-cyan-400/20 rounded-3xl p-5"
            />

          </div>

          {/* BUTTON */}

          <button
            onClick={addToCart}
            className="w-full py-5 rounded-3xl text-2xl font-black bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 flex justify-center items-center gap-3 shadow-[0_0_50px_rgba(59,130,246,0.4)]"
          >

            <ShoppingCart size={28} />

            Add Product

          </button>

          {/* CART */}

          <div className="mt-10 bg-white/5 border border-white/10 rounded-[40px] p-8">

            <div className="flex justify-between items-center mb-6">

              <div className="flex items-center gap-3">

                <PackageCheck size={30} />

                <h2 className="text-3xl font-black">
                  Order Cart
                </h2>

              </div>

              <div className="bg-cyan-500/20 px-5 py-2 rounded-2xl">
                {cart.length} Items
              </div>

            </div>

            {cart.length === 0 ? (

              <div className="text-center py-20 text-gray-400 text-xl">
                🚀 No products added yet
              </div>

            ) : (

              <div className="space-y-5">

                {cart.map((item, index) => (

                  <div
                    key={index}
                    className="bg-white/10 border border-white/10 rounded-3xl p-6 flex justify-between items-center"
                  >

                    <div>

                      <h3 className="text-2xl font-bold">
                        {item.category}
                      </h3>

                      <p className="text-gray-300 mt-2">
                        {item.brand} • {item.size}
                      </p>

                    </div>

                    <div className="flex items-center gap-5">

                      <div className="text-xl font-bold">
                        Qty: {item.quantity}
                      </div>

                      <button
                        onClick={() => removeItem(index)}
                        className="bg-gradient-to-r from-red-500 to-pink-500 px-5 py-3 rounded-2xl"
                      >

                        <Trash2 />

                      </button>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>

          {/* SUBMIT */}

          <button
            onClick={submitOrder}
            className="mt-10 w-full py-6 rounded-3xl text-3xl font-black bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600"
          >

            Submit Order

          </button>

          {/* SUCCESS */}

          {submitted && (

            <div className="mt-8 bg-green-500/20 border border-green-500/30 text-green-300 rounded-3xl p-6 text-center text-2xl font-black">

              ✅ Order Submitted Successfully

            </div>

          )}

        </div>

      </div>

    </div>

  );
}