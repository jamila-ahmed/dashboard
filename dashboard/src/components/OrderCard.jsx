import React from 'react'

function OrderCard({customer, amount, status}) {
  return (
    <div className="bg-white shadow-md rounded-lg p-6 hover:shadow transition-shadow w-full">

    <div className="mb-2">
    <p className="text-sm text-gray-500 mb-1">Customer</p>
    <h2 className='text-xl font-semibold'>{customer}</h2>
    </div>

    <div className='mb-2'>
      <p className="text-sm text-gray-400">Amount</p>
      <h3 className="text-2xl font-bold text-green-500">{amount}</h3>
    </div>

    <div>
      <span className={`px-3 py-1 rounded-full text-sm ${
        status === "Completed"
        ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
      }`}>{status}</span>
           
                </div>
    
    </div>
  )
}

export default OrderCard

