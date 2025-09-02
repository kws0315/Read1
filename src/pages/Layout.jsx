// components/Layout.jsx
import React from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import "./CSS/Layout.css";

export const Layout = ({ children }) => {
    return (
        <div className="layout">
            {/* 사이드바 */}
            <Sidebar />

            <div className="main-up">
                {/* 상단 헤더 */}
                <Header />
                {/* 페이지별 콘텐츠 */}
                <h1>Hello World!!</h1>
                {/*<main className="components-content">{children}</main>*/}
            </div>
        </div>
    );
};

export default Layout;
