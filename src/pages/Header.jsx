// pages/Header.jsx
import React from "react";
import { Link } from "react-router-dom";
import { Search, Bell, User } from "lucide-react";
import "./CSS/Header.css";

const Header = () => {
    return (
        <header className="header">
            <div className="header-left">
                <span className="logo">헬스투데이</span>
                <span className="divider">|</span>
                <Link to="/backtest/main" className="subtitle">
                    벡스테팅 Web
                </Link>
            </div>

            <div className="header-right">
                <div className="search-box">
                    <Search size={16} />
                    <input type="text" placeholder="Search" />
                </div>
                <Bell className="icon" size={18} />
                <User className="icon" size={18} />
            </div>
        </header>
    );
};

export default Header;
