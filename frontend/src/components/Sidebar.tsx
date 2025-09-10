import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar: React.FC = () => (
  <aside className="fixed left-0 top-0 h-full w-[225px] bg-[url(/rectangle-5670.svg)] bg-[100%_100%] z-40">
    <div className="absolute w-[136px] h-[21px] top-[1079px] left-[43px] flex items-center">
      <span className="ml-2 font-normal text-gray-400 text-base">Cloud money</span>
    </div>
    <nav className="absolute top-[77px] left-11 flex flex-col gap-12">
      <NavLink to="/" className="text-white text-lg font-normal hover:underline">공지사항</NavLink>
      <NavLink to="/backtest" className="text-white text-lg font-normal hover:underline">백테스팅</NavLink>
      <NavLink to="/community" className="text-white text-lg font-normal hover:underline">커뮤니티</NavLink>
      <NavLink to="/backtest/history" className="text-white text-lg font-normal hover:underline">백테스팅 이력</NavLink>
      <NavLink to="/mypage" className="text-white text-lg font-normal hover:underline">개인페이지</NavLink>
    </nav>
  </aside>
);

export default Sidebar;