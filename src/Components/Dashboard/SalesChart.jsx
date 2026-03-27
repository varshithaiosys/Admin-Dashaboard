import React from 'react'
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const dataTwo = [
    { name: "Electronics", value: 40, color: "#8884d8" },
    { name: "Clothing", value: 30, color: "#82ca9d" },
    { name: "Books", value: 20, color: "#ffc658" },
    { name: "Other", value: 10, color: "#ff7300" },

]

function SalesChart() {
    return (
        <div className='bg-white dark:bg-slate-900 backdrop-blur-xl rounded-b-2xl p-6
    border border-slate-200/50 dark:border-slate-700/50'>
            <div className='mb-6'>
                <h3 className='text-lg font-bold text-slate-800 dark:text-white'>Sales By Category</h3>
                <p className='text-sm text-slate-500 dark:text-slate-400'>Production Destribution</p>
            </div>
            <div className='h-55'>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={dataTwo}
                            dataKey="value"
                            cx="50%"
                            cy="50%"
                            innerRadius={40}
                            outerRadius={80}
                            paddingAngle={5}
                            label>
                            {dataTwo.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                                border: 'none',
                                borderRadius: '12px',
                                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
                            }}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className='space-y-3'>
                {dataTwo.map((item, index) => {
                    return (
                        <div key={index} className='flex items-center justify-between space-x-3'>
                            <div className="flex items-center space-x-3">
                                <div className='w-3 h-3 rounded-full' style={{ backgroundColor: item.color }}></div>
                                <span className='text-sm text-slate-600 dark:text-slate-300'>{item.name}</span>
                            </div>
                            <span className='text-sm font-semibold dark:text-white'>
                                {item.value}%
                            </span>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default SalesChart
