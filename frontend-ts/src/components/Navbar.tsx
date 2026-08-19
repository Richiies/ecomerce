import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../redux/store';
import { logout } from '../redux/slices/authSlice';

const Navbar: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((s) => s.auth.user);

  const handleLogout = () => { dispatch(logout()); navigate('/login'); };

  return (
    <nav style={{ background: '#1a1a2e', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Link to="/" style={{ color: '#e94560', fontSize: '1.4rem', fontWeight: 700, textDecoration: 'none' }}>ShopNest</Link>
      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Home</Link>
        {user ? (
          <>
            <Link to="/cart" style={{ color: '#fff', textDecoration: 'none' }}>Cart</Link>
            <Link to="/orders" style={{ color: '#fff', textDecoration: 'none' }}>Orders</Link>
            {user.role === 'admin' && (
              <>
                <Link to="/admin" style={{ color: '#f9ca24', textDecoration: 'none' }}>Admin</Link>
                <Link to="/admin/orders" style={{ color: '#f9ca24', textDecoration: 'none' }}>Manage Orders</Link>
              </>
            )}
            <button onClick={handleLogout} style={{ background: '#e94560', color: '#fff', border: 'none', padding: '0.4rem 1rem', borderRadius: 4, cursor: 'pointer' }}>
              Logout ({user.name})
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: '#fff', textDecoration: 'none' }}>Login</Link>
            <Link to="/register" style={{ color: '#fff', textDecoration: 'none' }}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
