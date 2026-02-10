import React from 'react'
import OrderCard from '../components/OrderCard'
import StatCard from '../components/statCard'



function Dashboard({ recentOrders, stats }) {
  return (
  
    <div className="w-full">

    <div className="max-w-7xl mx-auto px-4">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {stats.map((stat) => (
            <StatCard 
              key={stat.id}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              color={stat.color}
              change={stat.change}
            />
        ))}
    </div>
    </div>



    <div className="max-w-7xl mx-auto px-4">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {recentOrders.map((recent) => (
            <OrderCard
                key={recent.id}
                customer={recent.customer}
                amount={recent.amount}
                status={recent.status}

            />
        ))}
    </div>
    </div>
    </div>
  )
}

export default Dashboard