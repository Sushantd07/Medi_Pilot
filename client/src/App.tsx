import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import Landing from '@/pages/Landing';
import Dashboard from '@/pages/Dashboard';
import CarePlan from '@/pages/CarePlan';
import History from '@/pages/History';
import Schedule from '@/pages/Schedule';
import { LayoutDashboard, Pill, Calendar } from 'lucide-react';

function BottomNav() {
  const location = useLocation();
  if (location.pathname === '/') return null;

  const navs = [
    { path: '/dashboard', label: 'Home', icon: LayoutDashboard },
    { path: '/care-plan', label: 'Plan', icon: Pill },
    { path: '/history', label: 'History', icon: Calendar },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 px-6 flex justify-between items-center z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
      {navs.map(item => {
        const isActive = location.pathname === item.path;
        return (
          <Link key={item.path} to={item.path} className={`flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-blue-600' : 'text-gray-400'}`}>
            <item.icon className={`w-6 h-6 ${isActive ? 'fill-current' : ''}`} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="font-sans antialiased text-gray-900">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/care-plan" element={<CarePlan />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/history" element={<History />} />
        </Routes>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}

export default App;
