import React from 'react'

const page = () => {
  return (
     <section className="min-h-screen bg-gray-50 flex items-center justify-center text-center px-4">
      <div>
        <h1 className="text-4xl md:text-6xl font-bold text-blue-600 mb-4">Welcome to QuickCart</h1>
        <p className="text-gray-600 text-lg md:text-xl max-w-xl mx-auto mb-8">
          Your one-stop destination for shopping the latest trends and tech products. Enjoy seamless experience with blazing fast checkout.
        </p>
        <a
          href="/products"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition"
        >
          Browse Products
        </a>
      </div>
    </section>
  )
}

export default page