// pages/Sidebar.jsx
import React from "react";
// import { Link } from "react-router-dom"
import {
    BookOpen,
    ShoppingBag,
    Users,
    FileText,
    User,
    Cloud,
    Menu,
} from "lucide-react";
import "./CSS/Sidebar.css";

const Sidebar = () => {
    return (
        <div className="sidebar">
            {/* 상단 메뉴 버튼 */}
            <div className="menu-icon">
                <Menu size={20} />
            </div>

            {/* 메뉴 목록 */}
            <nav className="menu-list">
                <a href={"###"} className="menu-item">
                    <BookOpen size={18} /> 공지사항
                </a>
                <a href={"###"} className="menu-item">
                    <ShoppingBag size={18} /> 벡테스팅
                </a>
                <a href={"###"} className="menu-item">
                    <Users size={18} /> 커뮤니티
                </a>
                <a href={"###"} className="menu-item">
                    <FileText size={18} /> 벡테스팅 이력
                </a>
                <a href={"###"} className="menu-item">
                    <User size={18} /> 개인페이지
                </a>
            </nav>
            {/*<nav className="menu-list">*/}
            {/*    <Link to="/backtest/notice" className="menu-item">*/}
            {/*        <BookOpen size={18} /> 공지사항*/}
            {/*    </Link>*/}
            {/*    <Link to="/backtest/Backtestings" className="menu-item">*/}
            {/*        <ShoppingBag size={18} /> 벡테스팅*/}
            {/*    </Link>*/}
            {/*    <Link to="/backtest/community" className="menu-item">*/}
            {/*        <Users size={18} /> 커뮤니티*/}
            {/*    </Link>*/}
            {/*    <Link to="/backtest/history" className="menu-item">*/}
            {/*        <FileText size={18} /> 벡테스팅 이력*/}
            {/*    </Link>*/}
            {/*    <Link to={"/backtest/mypage/${userId}"} className="menu-item">*/}
            {/*        <User size={18} /> 개인페이지*/}
            {/*    </Link>*/}
            {/*</nav>*/}

            {/* 하단 Cloud money */}
            <div className="cloud-money">
                <Cloud size={16} /> Cloud money
            </div>
        </div>
    );
};

export default Sidebar;
