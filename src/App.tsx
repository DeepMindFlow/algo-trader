import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Backtest from './pages/Backtest'
import WalkForward from './pages/WalkForward'
import './App.css'

function App() {
  return (
      <BrowserRouter>
        <div className="flex h-screen bg-[#0f1117] text-slate-300 font-mono">
          <aside className="w-14 bg-[#0a0c10] border-r border-slate-800 flex flex-col items-center py-4 gap-2">
            <span className="text-indigo-400 font-bold text-sm mb-3">AT</span>
            <NavLink
                to="/"
                className={({ isActive }) =>
                    `w-9 h-9 rounded-lg flex items-center justify-center text-xs ${isActive ? 'bg-slate-700 text-white' : 'text-slate-500 hover:bg-slate-800'}`
                }
            >
              D
            </NavLink>
            <NavLink
                to="/backtest"
                className={({ isActive }) =>
                    `w-9 h-9 rounded-lg flex items-center justify-center text-xs ${isActive ? 'bg-slate-700 text-white' : 'text-slate-500 hover:bg-slate-800'}`
                }
            >
              B
            </NavLink>
            <NavLink
                to="/walkforward"
                className={({ isActive }) =>
                    `w-9 h-9 rounded-lg flex items-center justify-center text-xs ${isActive ? 'bg-slate-700 text-white' : 'text-slate-500 hover:bg-slate-800'}`
                }
            >
              W
            </NavLink>
          </aside>
          <main className="flex-1 overflow-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/backtest" element={<Backtest />} />
              <Route path="/walkforward" element={<WalkForward />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
  )
}

export default App