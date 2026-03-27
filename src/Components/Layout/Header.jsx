import { Bell, ChevronDown, Filter, Menu, Plus, Search, Settings, Sun, Moon } from 'lucide-react'
import React, {useState, useEffect} from 'react'

function Header({sideBarcollapsed, onToggleSidebar}) {
     const [darkMode, setDarkMode] = useState(false);

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  // Apply theme
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);
  return (
    <div className='bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b 
    border-slate-200/50 dark:slate-700/50 px-6 py-4'>
        <div className='flex items-center justify-between'>
            <div className="flex items-center space-x-4">
                <button className='p-2 rounded-lg text-slate-600 dark:text-slate-300 
                hover:bg-slate-100 dark:hover:hover:bg-slate-800 transition-colors' onClick={onToggleSidebar}>
                    <Menu className='w-5 h-5'/>
                </button>
                <div className='hidden md:block'>
                    <h1 className='text-2xl font-black text-slate-800 dark:text-white'>Dashboard</h1>
                    <p className='dark:text-white'>Welcome Back, Varsha! here's what's Happening</p>
                </div>
            </div>

            <div className="flex-1 max-w-md mx-8">
                <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                      <input type="text" placeholder="Search..." 
                         className='w-full pl-10 pr-4 py-2.5 bg-slate-100 border border-slate-200
                           dark:border-slate-200 dark:border-slate-700 rounded-xl text-slate-800
                           dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2
                            focus:ring-blue-500 focus:border-tranaparent transition-all'/>
                    <button className='absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5
                     text-slate-400  hover:text-slate-600 dark:hover:text-slate-300 '>
                             <Filter />
                    </button>
                    
                </div>
            </div>

            <div className='flex items-center space-x-3'>
                <button className="hidden lg:flex items-center space-x-2 py-2 px-4 bg-gradient-to-r 
                from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-shadow">
                <Plus className='w-4 h-4'/>
                <span className='text-sm font-medium'>New</span>
                </button>
                {/* <button className='p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 
                    dark:hover:bg-slate-800 transition-colors' onClick={() => setDarkMode(!darkMode)}>
                    <Sun className='w-5 h-5' />
                </button> */}
                 <button
            className='p-2.5 rounded-xl text-slate-600 dark:text-slate-300 
            hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors'
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? (
              <Moon className='w-5 h-5' />   // 🌙 Dark mode
            ) : (
              <Sun className='w-5 h-5' />    // ☀️ Light mode
            )}
          </button>

                <button className='relative p-2.5 rounded-xl text-slate-600
                 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800  transition-colors'>
                    <Bell className='w-5 h-5'/>
                    <span className='absolute -top-2 left-5 w-5 h-5 bg-red-500 text-white text-xs 
                    rounded-full flex items-center justify-center'>3</span>
                </button>

                <button className='p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 
                    dark:hover:bg-slate-800 transition-colors'>
                    <Settings className='w-5 h-5'/>
                </button>

                <div className="flex items-center space-x-3 pl-3 border-l border-slate-200 dark:border-slate-700">
                    <img src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=600&w=600" className='w-8 h-8 rounded-full ring-2 ring-blue-500'/>
                    <div className="hidden md:block">
                        <p className='font-medium text-slate-500 dark:text-slate-400'>Varsha</p>
                        <p className='text-xs text-slate-500 dark:text-slate-400'>Administrator</p>
                    </div>
                <ChevronDown className='w-4 h-4 text-slate-400'/>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Header
