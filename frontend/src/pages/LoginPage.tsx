import React, { useState } from "react";
import { login } from "../services/auth";
import { useNavigate } from "react-router-dom";
import x1 from "./1.svg";
import x2 from "./2.svg";
import eyebrow from "./eyebrow.svg";
import fill110 from "./fill-110.svg";
import fill111 from "./fill-111.svg";
import image from "./image.svg";
import leftEye from "./left-eye.svg";
import line13 from "./line-13.svg";
import mouth from "./mouth.svg";
import rightEye from "./right-eye.svg";
import vector2 from "./vector-2.svg";
import vector3 from "./vector-3.svg";
import vector4 from "./vector-4.svg";
import vector5 from "./vector-5.svg";
import vector6 from "./vector-6.svg";
import vector9 from "./vector-9.svg";
import vector10 from "./vector-10.svg";
import vector12 from "./vector-12.svg";
import vector from "./vector.svg";
import '../Styles/LoginPage.css';

// 모달 컴포넌트
const Modal: React.FC<{ open: boolean; onClose: () => void; children: React.ReactNode }> = ({ open, onClose, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
      <div className="bg-white rounded shadow-lg p-6 min-w-[250px]">
        {children}
        <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded" onClick={onClose}>확인</button>
      </div>
    </div>
  );
};

const LoginPage: React.FC = () => {
  const [formData, setFormData] = useState({ id: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMsg, setModalMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (field: "id" | "password", value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    try {
      await login({ email: formData.id, password: formData.password });
      setModalMsg("로그인되었습니다.");
      setIsSuccess(true);
      setModalOpen(true);
    } catch {
      setModalMsg("다시 입력하십시오");
      setIsSuccess(false);
      setModalOpen(true);
    }
  };

  const handleModalClose = () => {
    setModalOpen(false);
    if (isSuccess) {
      navigate("/");
    } else {
      setFormData((prev) => ({ ...prev, password: "" }));
    }
  };

  const togglePasswordVisibility = () => setShowPassword((v) => !v);

  return (
    <div className="bg-[#f8f9fd] min-h-screen w-screen grid justify-items-center [align-items:start]">
      <div className="bg-[#f8f9fd] w-[1728px] h-[1117px] relative">
        {/* Sidebar */}
        <nav className="absolute w-[225px] h-[1117px] top-0 left-0 bg-[url(/rectangle-5670.svg)] bg-[100%_100%]">
          {/* Cloud money logo */}
          <div className="absolute w-[136px] h-[21px] top-[1079px] left-[43px] flex items-center">
            <div className="relative w-[29px] h-[18px]">
              <img className="absolute w-7 h-4 top-0 left-0" alt="" src={fill111} />
              <img className="absolute w-7 h-4 top-0.5 left-px" alt="" src={fill110} />
              <img className="absolute w-[3px] h-[3px] top-[7px] left-2.5" alt="" src={leftEye} />
              <img className="absolute w-[3px] h-[3px] top-[7px] left-[17px]" alt="" src={rightEye} />
              <img className="absolute w-[11px] h-[3px] top-3 left-2.5" alt="" src={mouth} />
              <img className="absolute w-0.5 h-[3px] top-[5px] left-4" alt="" src={eyebrow} />
              <img className="absolute w-0.5 h-[3px] top-1.5 left-[13px]" alt="" src={image} />
            </div>
            <div className="ml-2 [font-family:'DM_Sans-Regular',Helvetica] font-normal text-gray-400 text-base">Cloud money</div>
          </div>
          {/* Navigation */}
          <div className="absolute top-[77px] left-11 flex flex-col gap-12">
            <a href="/" className="flex items-center gap-3 text-white text-lg font-normal [font-family:'DM_Sans'] hover:underline">
              <img src={vector} alt="" className="w-3 h-5" />
              공지사항
            </a>
            <a href="/backtest" className="flex items-center gap-3 text-white text-lg font-normal [font-family:'DM_Sans'] hover:underline">
              <img src={vector3} alt="" className="w-[18px] h-[22px]" />
              백테스팅
            </a>
            <a href="/community" className="flex items-center gap-3 text-white text-lg font-normal [font-family:'DM_Sans'] hover:underline">
              <img src={vector4} alt="" className="w-6 h-6" />
              커뮤니티
            </a>
            <a href="/backtest/history" className="flex items-center gap-3 text-white text-lg font-normal [font-family:'DM_Sans'] hover:underline">
              <img src={vector5} alt="" className="w-5 h-6" />
              백테스팅 이력
            </a>
            <a href="/mypage" className="flex items-center gap-3 text-white text-lg font-normal [font-family:'DM_Sans'] hover:underline">
              <img src={vector6} alt="" className="w-2.5 h-5" />
              개인페이지
            </a>
          </div>
        </nav>
        {/* Header */}
        <header className="absolute w-[1503px] h-[65px] top-0 left-[225px] bg-white flex items-center px-8" role="banner">
          <div className="ml-auto flex items-center gap-4">
            <div className="w-[43px] h-[43px] bg-[#e0e4f7] rounded-full flex items-center justify-center">
              <img src={vector9} alt="" className="w-[15px] h-[7px]" />
              <img src={vector10} alt="" className="w-[9px] h-[9px]" />
            </div>
            <img src={vector12} alt="" className="w-6 h-[23px]" />
          </div>
          <div className="absolute left-7 top-3.5 flex items-center gap-4">
            <h1 className="font-bold text-crypto-purple text-lg">캡스톤디자인</h1>
            <span className="font-medium text-gray-500 text-lg">백스테팅 Web</span>
            <img src={line13} alt="" className="w-px h-[37px] object-cover" />
          </div>
        </header>
        {/* Main (Login Form) */}
        <main className="flex flex-col w-[388px] h-[695px] items-center justify-center gap-2.5 absolute top-[211px] left-[783px]" role="main">
          <h2 className="w-[532.81px] h-[172.87px] text-[45px] font-bold text-black text-center leading-[28.2px]">로그인</h2>
          <form className="w-[520px] h-[136px]" onSubmit={handleLogin}>
            <div className="w-[520px] h-[68px] mb-2">
              <div className="relative w-full h-[70px] bg-white border border-solid border-[#212121]">
                <div className="relative w-[458px] h-[50px] top-3 left-[21px]">
                  <input
                    type="text"
                    id="userId"
                    value={formData.id}
                    onChange={e => handleInputChange("id", e.target.value)}
                    className="absolute w-[452px] h-[31px] top-[19px] left-0.5 font-normal text-[#616161] text-base bg-transparent border-none outline-none"
                    aria-labelledby="idLabel"
                  />
                  <label id="idLabel" htmlFor="userId" className="absolute w-[107px] top-0 left-0 font-medium text-[#424242] text-[15px]">ID</label>
                </div>
              </div>
            </div>
            <div className="w-[520px] h-[68px]">
              <div className="relative w-full h-[70px] bg-white border border-solid border-[#e0e0e0]">
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute w-[22px] h-4 top-[26px] left-[484px] bg-[url(/eye.png)] bg-[100%_100%]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                />
                <div className="absolute w-[452px] h-[46px] top-3 left-[23px]">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="userPassword"
                    value={formData.password}
                    onChange={e => handleInputChange("password", e.target.value)}
                    className="absolute w-[452px] h-7 top-[18px] left-0 font-light text-[#757575] text-base bg-transparent border-none outline-none"
                    aria-labelledby="passwordLabel"
                  />
                  <label id="passwordLabel" htmlFor="userPassword" className="absolute w-[123px] top-0 left-0 font-medium text-[#616161] text-[15px]">PASSWORD</label>
                </div>
              </div>
            </div>
            <button
              type="submit"
              className="relative w-[522px] h-[100px] mt-6 bg-[#156fee] hover:bg-[#1456cc] focus:bg-[#1456cc] focus:outline-none focus:ring-2 focus:ring-[#156fee] focus:ring-offset-2 transition-colors"
              aria-label="로그인"
            >
              <span className="absolute w-[99px] h-[100px] top-0 left-[211px] font-medium text-white text-3xl flex items-center justify-center">로그인</span>
            </button>
          </form>
          <nav className="flex w-[775px] h-[115px] justify-center gap-[50px] pl-[50px] pr-[30px] py-2.5 items-center" role="navigation" aria-label="Account actions">
            <a href="/signup" className="font-semibold text-[#2e90fa] text-base hover:underline">회원가입</a>
            <img className="w-px h-[50px] object-cover" alt="" src={x1} />
            <a href="/find-id" className="font-semibold text-[#2e90fa] text-base hover:underline">아이디 찾기</a>
            <img className="w-px h-[50px] object-cover" alt="" src={x2} />
            <a href="/find-password" className="font-semibold text-[#2e90fa] text-base hover:underline">비밀번호 찾기</a>
          </nav>
        </main>
        <Modal open={modalOpen} onClose={handleModalClose}>
          <div className="text-center">{modalMsg}</div>
        </Modal>
      </div>
    </div>
  );
};

export default LoginPage;

