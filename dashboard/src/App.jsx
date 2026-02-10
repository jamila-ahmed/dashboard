import React from 'react'
import { Users, DollarSign, ShoppingCart, Package } from "lucide-react"
import Dashboard from './pages/Dashboard'

// In Dashboard.jsx
const stats = [
  { id: 1, title: "Total Users", value: "1,234", icon: Users, color: "bg-blue-500", change: "+12%" },
  { id: 2, title: "Revenue", value: "$12,450", icon: DollarSign, color: "bg-green-500", change: "+8%" },
  { id: 3, title: "Orders", value: "567", icon: ShoppingCart, color: "bg-purple-500", change: "+23%" },
  { id: 4, title: "Products", value: "89", icon: Package, color: "bg-orange-500", change: "+5%" }
]

const recentOrders = [
  { id: 1, customer: "John Doe", amount: "$120", status: "Completed" },
  { id: 2, customer: "Jane Smith", amount: "$85", status: "Pending" },
  { id: 3, customer: "Mike Johnson", amount: "$200", status: "Completed" },
]

function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
     <div className="max-w-7xl mx-auto">
      <h1 className='text-3xl font-bold mb-6 text-center'>Dashboard</h1>

      <h2 className='text-xl font-semibold mb-6 text-center'>Recent Orders</h2>
     </div>
        
     <Dashboard recentOrders={recentOrders} stats={stats}/>
    </div>
  )
}

export default App