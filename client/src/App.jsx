// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthProvider, AuthContext } from './context/AuthContext';
import CookieConsent from './components/CookieConsent';

import HomePage       from './pages/Home';
import CategoryPage   from './pages/Category';
import LoginPage      from './pages/LoginPage';
import NewsDetail     from './pages/NewsDetail';
import AdminDashboard from './pages/AdminDashboard';
import FactCheckPage  from './pages/FactCheckPage';
import SavedArticles  from './pages/SavedArticles';
import Settings       from './pages/Settings';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword  from './pages/ResetPassword';

const Spinner = () => (
  <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:'100vh', background:'#faf8f4' }}>
    <div style={{ width:36, height:36, border:'3px solid #e2ddd6', borderTopColor:'#bf4626', borderRadius:'50%', animation:'spin 0.8s linear infinite' }}/>
    <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
  </div>
);

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <Spinner/>;
  return user ? children : <Navigate to="/login" replace/>;
};

const AdminRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <Spinner/>;
  if (!user)   return <Navigate to="/login" replace/>;
  if (user.role !== 'admin' && user.role !== 'editor') return <Navigate to="/" replace/>;
  return children;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        {/* Cookie consent banner — shown on all pages */}
        <CookieConsent/>

        <Routes>
          {/* Public */}
          <Route path="/"                      element={<HomePage/>}/>
          <Route path="/category/:slug"        element={<CategoryPage/>}/>
          <Route path="/news/:id"              element={<NewsDetail/>}/>
          <Route path="/login"                 element={<LoginPage/>}/>
          <Route path="/fact-check"            element={<FactCheckPage/>}/>

          {/* Auth flows */}
          <Route path="/forgot-password"       element={<ForgotPassword/>}/>
          <Route path="/reset-password/:token" element={<ResetPassword/>}/>

          {/* Private */}
          <Route path="/bookmarks" element={<PrivateRoute><SavedArticles/></PrivateRoute>}/>
          <Route path="/settings"  element={<PrivateRoute><Settings/></PrivateRoute>}/>

          {/* Admin/Editor */}
          <Route path="/admin" element={<AdminRoute><AdminDashboard/></AdminRoute>}/>

          {/* 404 */}
          <Route path="*" element={<Navigate to="/" replace/>}/>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;