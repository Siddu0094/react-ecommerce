import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { clearcart, decreaseQt, increaseQt, removeitem } from './redux/Slice'

const Cart = () => {
  const products = useSelector((store) => store.cart.value)
  const totalprice = products.reduce(
    (acc, curr) => acc + curr.price * curr.quantity,
    0
  )

  const dispatch = useDispatch()

  return (
    <div className="max-w-6xl mx-auto p-6">

      {/* Heading */}
      <h1 className="text-3xl font-bold mb-4 text-gray-800">
        {products.length > 0 ? 'Your Cart' : 'Add Items to Cart'}
      </h1>

      {/* Clear Cart Button */}
      {products.length > 0 && (
        <button
          onClick={() => dispatch(clearcart())}
          className="bg-red-500 text-white px-4 py-2 rounded-md font-semibold mb-6 hover:bg-red-600"
        >
          Clear Cart
        </button>
      )}

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center space-y-3"
          >
            <img
              src={product.thumbnail}
              alt=""
              className="w-40 h-40 object-cover rounded"
            />

            <h1 className="font-bold text-lg text-gray-800">{product.title}</h1>
            <h2 className="text-gray-600 text-md">
              Price: <span className="font-semibold">₹ {product.price}</span>
            </h2>

            {/* Quantity Section */}
            <div className="flex items-center space-x-5 text-xl font-bold">
              <button
                onClick={() => dispatch(increaseQt(product))}
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
              >
                +
              </button>

              <span>{product.quantity}</span>

              <button
                onClick={() => dispatch(decreaseQt(product))}
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
              >
                -
              </button>
            </div>

            {/* Delete Button */}
            <button
              onClick={() => dispatch(removeitem(product))}
              className="bg-red-600 text-white font-semibold px-4 py-2 rounded-md hover:bg-red-700"
            >
              Remove Item
            </button>
          </div>
        ))}
      </div>

      {/* Total Price */}
      {products.length > 0 && (
        <h1 className="text-2xl font-semibold mt-6 text-gray-800">
          Total Price: <span className="font-bold">₹ {totalprice}</span>
        </h1>
      )}
    </div>
  )
}

export default Cart
