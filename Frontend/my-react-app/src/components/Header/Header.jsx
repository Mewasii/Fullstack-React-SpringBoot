import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header({ currentUser, onLogout }) {
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <Link to="/">Your Logo</Link>
        </div>
        
        <nav className="nav-menu">
          <Link to="/" className="nav-link">Trang chủ</Link>
          <Link to="/about" className="nav-link">About Us</Link>
          <Link to="/products" className="nav-link">Sản phẩm</Link>
          <Link to="/contact" className="nav-link">Liên hệ</Link>
        </nav>

        <div className="user-section">
          {currentUser ? (
            <div className="user-menu">
              <button 
                className="user-button"
                onClick={() => setShowUserMenu(!showUserMenu)}
              >
                👤 {currentUser.username}
              </button>
              
              {showUserMenu && (
                <div className="dropdown-menu">
                  <Link to="/profile" className="dropdown-item">
                    Thông tin cá nhân
                  </Link>
                  <Link to="/orders" className="dropdown-item">
                    Đơn hàng của tôi
                  </Link>
                  <Link to="/settings" className="dropdown-item">
                    Cài đặt
                  </Link>
                  <hr />
                  <button 
                    onClick={onLogout}
                    className="dropdown-item logout-item"
                  >
                    Đăng xuất
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="login-button">
              Đăng nhập
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;