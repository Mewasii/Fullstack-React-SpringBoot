import React from 'react';
import './HomePage.css';

function HomePage({ currentUser }) {
  return (
    <div className="homepage">
      <div className="hero-section">
        <h1>Chào mừng đến với Website</h1>
        <p>Xin chào, {currentUser?.username}! Bạn đã đăng nhập thành công.</p>
      </div>
      
      <div className="content-section">
        <h2>Nội dung trang chủ</h2>
        <div className="features">
          <div className="feature-card">
            <h3>Tính năng 1</h3>
            <p>Khám phá các sản phẩm và dịch vụ của chúng tôi</p>
          </div>
          <div className="feature-card">
            <h3>Tính năng 2</h3>
            <p>Quản lý thông tin cá nhân và đơn hàng</p>
          </div>
          <div className="feature-card">
            <h3>Tính năng 3</h3>
            <p>Hỗ trợ khách hàng 24/7</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;