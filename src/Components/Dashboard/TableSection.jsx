import { MoreHorizontal, TrendingUp } from 'lucide-react'
import React from 'react'

const recentOrders = [
    {
        id: 'ORD-001',
        customer: 'John Doe',
        product: 'Wireless Headphones',
        amount: 199.99,
        status: 'Pending',
        date: '2023-10-15'
    },
    {
        id: 'ORD-002',
        customer: 'Jane Smith',
        product: 'Smartphone',
        amount: 699.99,
        status: 'Completed',
        date: '2023-10-14'
    },
    {
        id: 'ORD-003',
        customer: 'Alice Johnson',
        product: 'Laptop',
        amount: 1299.99,
        status: 'Cancelled',
        date: '2023-10-13'
    }, {
        id: 'ORD-004',
        customer: 'Bob Brown',
        product: 'Smartwatch',
        amount: 249.99,
        status: 'Pending',
        date: '2023-10-12'
    },
    {
        id: 'ORD-005',
        customer: 'Charlie Davis',
        product: 'Tablet',
        amount: 499.99,
        status: 'Completed',
        date: '2023-10-11'
    },
];

const topProducts = [
  {
    name: 'MacBook Pro 15',
    sales: 2367,
    revenue: '$254,759',
    trend: 'up',
    change: '+12%'
  },
  {
    name: 'iPhone 14 Pro',
    sales: 1890,
    revenue: '$198,430',
    trend: 'up',
    change: '+8%'
  },
  {
    name: 'AirPods Pro',
    sales: 3200,
    revenue: '$159,200',
    trend: 'up',
    change: '+15%'
  },
  {
    name: 'Samsung Galaxy S23',
    sales: 1450,
    revenue: '$132,780',
    trend: 'down',
    change: '-5%'
  },
  {
    name: 'Dell XPS 13',
    sales: 980,
    revenue: '$110,500',
    trend: 'down',
    change: '-3%'
  },
  {
    name: 'iPad Air',
    sales: 2100,
    revenue: '$175,600',
    trend: 'up',
    change: '+10%'
  }
];

function TableSection() {

    const getStatusColor = (status) => {
        switch (status) {
            case 'Pending':
                return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
            case 'Completed':
                return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
            case 'Cancelled':
                return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
            default:
                return 'bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300'
        }
    }

    return (
        <div className='space-y-6'>
            <div className='bg-white/60 dark:bg-slate-900/80 backdrop-blur-xl rounded-lg-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden'>
                <div className='p-6 border-b border-slate-200/50 dark:border-slate-700/50'>
                    <div className='flex items-center justify-between'>
                        <div>
                            <h2 className='text-lg font-semibold text-slate-800 dark:text-white'>
                                Recent Orders
                            </h2>
                            <p className='text-sm text-slate-500 dark:text-slate-400'>
                                Here are your recent orders
                            </p>
                        </div>
                        <button className='text-blue-600 hover:text-blue-700 text-sm font-medium'>
                            View All
                        </button>
                    </div>
                </div>
                {/* Table */}

                <div className='overflow-x-auto'>
                    <table>
                        <thead>
                            <tr>
                                <th className='text-left p-4 text-sm font-semibold text-slate-600'>
                                    Order ID
                                </th>
                                <th className='text-left p-4 text-sm font-semibold text-slate-600'>
                                    Name
                                </th>
                                <th className='text-left p-4 text-sm font-semibold text-slate-600'>
                                    product
                                </th>
                                <th className='text-left p-4 text-sm font-semibold text-slate-600'>
                                    Amount
                                </th>
                                <th className='text-left p-4 text-sm font-semibold text-slate-600'>
                                    Status
                                </th>
                                <th className='text-left p-4 text-sm font-semibold text-slate-600'>
                                    Date
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentOrders.map((order, index) => {
                                return (
                                    <tr className='border-b border-slate-200/50 dark:border-slate-700/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors'>
                                        <td className='p-4' key={index}>
                                            <span className='text-sm font-medium text-blue dark:text-white'>
                                                {order.id}
                                            </span>
                                        </td>
                                        <td className='p-4'>
                                            <span className='text-sm text-slate-800 dark:text-white'>
                                                {order.customer}
                                            </span>
                                        </td>
                                        <td className='p-4'>
                                            <span className='text-sm text-slate-800 dark:text-white'>
                                                {order.product}
                                            </span>
                                        </td>
                                        <td className='p-4'>
                                            <span className='text-sm text-slate-800 dark:text-white'>
                                                {order.amount}
                                            </span>
                                        </td>
                                        <td className='p-4'>
                                            <span className={`text-slate-400 dark:text-white text-xs font-medium px-3 py-1 rounded-full ${getStatusColor(order.status)}`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className='p-4'>
                                            <span className='text-sm text-slate-800 dark:text-white'>
                                                <MoreHorizontal className='w-4 h-4' />
                                            </span>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Top Products */}
            <div className='bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden'>
                <div className='p-6 border-b border-slate-200/50 dark:border-slate-700/50'>
                    <div className='flex items-center justify-between'>
                        <div className="text-lg font-bold text-slate-800 dark:text-white">
                            <h3 className='text-lg font-bold text-slate-800 dark:text-white'>
                                Top Products
                            </h3>
                              <p className='text-sm text-slate-500 dark:text-slate-400'>
                            Best Performing products this month
                        </p>
                        </div>
                              <button className='text-blue-500 hover:text-blue-700 text-sm font-medium'>
                        View All
                    </button>
                      
                    </div>
              
                </div>

                {/*- Dynamic Data-*/}

                <div className='p-6 space-y-2'>
                   {topProducts.map((product, index) => {
                    return(
                         <div className='flex items-center justify-between p-2 rounded-xl
                    hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors'>
                        <div className="flex-1"> 
                            <h4 className='text-sm font-semibold text-slate-800 dark:text-white'>
                                {product.name}
                            </h4>
                            <p className='text-xs text-slate-500 dark:text-slate-400'>
                                {product.sales}
                            </p>
                        </div>
                        <div className='text-right'>
                            <p className='text-sm font-semibold text-slate-800 dark:text-white'
                            > {product.revenue}
                        </p>
                        <div className='flex items-center space-x-1'>
                           <TrendingUp className={`w-3 h-3 ${
            product.trend === 'up' ? 'text-emerald-500' : 'text-red-500'
          }`} />
                            <span className='dark:text-white'> {product.change}</span>
                        </div>
                        </div>
                    </div>
                    )
                   })}
                </div>

            </div>
        </div>
    )
}

export default TableSection
