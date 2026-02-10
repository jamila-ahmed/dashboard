import React from "react"


function StatCard({ title, value, icon: Icon, color, change }) {


    return(
        <div className="bg-white shadow-md p-6 hover:shadow transition-shadow rounded-lg">

       <div className="flex items-center justify-between mb-4"> 
       <div className={`${color} p-6 rounded-lg shadow-md mb-4`}>
          <Icon className="w-8 h-6 text-white" />
       </div>

       <p className="text-2xl font-bold text-green-600">{change}</p>
        </div> 

        <p className="text-sm text-gray-500 mb-1">{title}</p>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">{value}</h2>
        

        </div>
    )
}

export default StatCard