import { AlertCircle, Clock, MessageSquare, Settings, ShoppingCart, Users } from 'lucide-react'
import React from 'react'

const activites = [
  {
    id: 1,
    type: "system",
    icon: Settings,
    description: "Database Backup completed",
    time: "1 hour Ago",
    color: "text-orange-500",
    bgColor: "bg-orange-100 dark:bg-orange-900/10"
  },
  {
    id: 2,
    type: "user",
    icon: Users,
    description: "New user registered",
    time: "2 hours ago",
    color: "text-blue-500",
    bgColor: "bg-blue-100 dark:bg-blue-900/10"
  },
  {
    id: 3,
    type: "order",
    icon: ShoppingCart,
    description: "New order placed",
    time: "3 hours ago",
    color: "text-green-500",
    bgColor: "bg-green-100 dark:bg-green-900/10"
  },
  {
    id: 4,
    type: "message",
    icon: MessageSquare,
    description: "New message received",
    time: "5 hours ago",
    color: "text-purple-500",
    bgColor: "bg-purple-100 dark:bg-purple-900/10"
  },
  {
    id: 5,
    type: "alert",
    icon: AlertCircle,
    description: "Server CPU usage high",
    time: "6 hours ago",
    color: "text-red-500",
    bgColor: "bg-red-100 dark:bg-red-900/10"
  }
];

function ActivityFeed() {
  return (
    <div className='bg-white/80 dark:bg-slate-900/80
     backdrop-blur-xl rounded-2xl border
      border-slate-200/50 dark:border-slate-760/50'>
      <div className='flex justify-between p-6 border-b border-slate-200/50 dark:border-slate-700/50'>
        <div>
          <h3 className='text-bg font-bold text-slate-800 dark:text-white'>
            Activity Feed
          </h3>
          <p className='text-sm text-slate-500 dark:text-white-400'>
            Recent System Activities
          </p>
        </div>
        <button className='text-blue hover:text-blue-700 text-sm font-medium dark:text-white'>
          View All
        </button>
      </div>
      <div className='p-6'>
        <div className='space-y-4'>
          {activites.map((activity, index) => {
            return (
              <div className='flex items-start space-x-4 py-3 rounded-xl hover:bg-slate-50
           dark:hover:bg-slate-800/50 transition-colors'>
                <div className={`p-2 rounded-lg ${activity.bgColor}`}>
                   <activity.icon  className={`w-4 h-4 ${activity.color}`}/>
                </div>
                <div className='flex-1 min-w-0'>
                  <h4 className='text-sm font-semibold text-slate-800 dark:text-white'>
                    {activity.title}
                  </h4>
                  <p className='text-sm  text-slate-600 dark:text-white truncate'>
                    {activity.description}
                    </p>
                  <div className='flex items-center-safe space-x-1 mt-1'>
                    <Clock className='w-3 h-3 text-slate-400' />
                    <span className='text-xs text-slate-500 dark:-slate-400'>
                      {activity.time}
                    </span>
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

export default ActivityFeed
