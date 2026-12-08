import './App.css';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import Profile from './pages/Profile';
import Jobs from './pages/Jobs';
import OpportunityDetails from './pages/OpportunityDetails';
import MyApplications from './pages/MyApplications';
function App() {
  const path = window.location.pathname;

  if (path === '/login') {
    return <Login />;
  }

  if (path === '/register') {
    return <Register />;
  }

  if (path === '/dashboard') {
    return <StudentDashboard />;
  }
if (path === '/profile') {
  return <Profile />;
}
if (path === '/jobs') {
  return <Jobs />;
}
if (path === '/opportunity-details') {
  return <OpportunityDetails />;
}
if (path === '/my-applications') {
  return <MyApplications />;
}
  return <Home />;
}

export default App;