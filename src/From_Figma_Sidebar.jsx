import React from "react";
import eyebrow from "./eyebrow.svg";
import fill110 from "./fill-110.svg";
import fill111 from "./fill-111.svg";
import image from "./image.svg";
import leftEye from "./left-eye.svg";
import mouth from "./mouth.svg";
import rightEye from "./right-eye.svg";
import vector2 from "./vector-2.svg";
import vector3 from "./vector-3.svg";
import vector4 from "./vector-4.svg";
import vector5 from "./vector-5.svg";
import vector6 from "./vector-6.svg";
import vector from "./vector.svg";

const menuItems = [
    {
        id: 1,
        icon: [vector, vector2],
        text: "공지사항",
        top: "77px",
    },
    {
        id: 2,
        icon: [vector3, vector4],
        text: "백테스팅",
        top: "146px",
    },
    {
        id: 3,
        icon: "/vector-8.svg",
        text: "커뮤니티",
        top: "215px",
        isBackground: true,
    },
    {
        id: 4,
        icon: "/vector-7.svg",
        text: "백테스팅 이력",
        top: "285px",
        isBackground: true,
    },
    {
        id: 5,
        icon: [vector5, vector6],
        text: "개인페이지",
        top: "356px",
    },
];

export const Box = () => {
    return (
        <nav
            className="relative w-[225px] h-[1117px]"
            role="navigation"
            aria-label="Main navigation"
        >
            <div className="fixed w-[225px] h-[1117px] top-0 left-0 bg-[url(/rectangle-5670.svg)] bg-[100%_100%]">
                {/* Logo */}
                <div
                    className="w-7 h-6 top-[19px] left-[13px] aspect-[1.15] absolute bg-[url(/vector-9.svg)] bg-[100%_100%]"
                    role="img"
                    aria-label="Logo"
                />

                {/* Menu Items */}
                {menuItems.map((item) => (
                    <div
                        key={item.id}
                        className={`absolute ${item.id === 1 ? "w-[110px]" : item.id === 2 ? "w-[111px]" : item.id === 3 ? "w-[110px]" : item.id === 4 ? "w-[148px]" : "w-[126px]"} h-[23px]`}
                        style={{ top: item.top, left: item.id === 2 ? "43px" : "44px" }}
                    >
                        <button
                            className="flex items-center w-full h-full group hover:opacity-80 transition-opacity"
                            aria-label={item.text}
                        >
                            {/* Icon rendering */}
                            {Array.isArray(item.icon) ? (
                                <div
                                    className={`${item.id === 1 ? "w-[23px] h-5 top-0.5" : item.id === 2 ? "w-[27px] h-[23px] top-0" : "w-[22px] h-6 top-0"} absolute left-0`}
                                >
                                    {item.icon.map((iconSrc, index) => (
                                        <img
                                            key={index}
                                            className={`absolute ${
                                                item.id === 1
                                                    ? index === 0
                                                        ? "w-3 h-5 top-0 left-0"
                                                        : "w-3 h-5 top-0 left-[11px]"
                                                    : item.id === 2
                                                        ? index === 0
                                                            ? "w-[18px] h-[22px] top-px left-0"
                                                            : "w-[21px] h-[23px] top-0 left-1.5"
                                                        : index === 0
                                                            ? "w-[22px] h-[11px] top-3.5 left-0"
                                                            : "w-[11px] h-[11px] top-0 left-1.5"
                                            }`}
                                            alt=""
                                            src={iconSrc}
                                        />
                                    ))}
                                </div>
                            ) : item.isBackground ? (
                                <div
                                    className={`${item.id === 3 ? "w-[23px] h-[23px] top-0 left-0 aspect-[1]" : "w-5 h-[23px] top-0 left-0 aspect-[0.88]"} absolute bg-[url(${item.icon})] bg-[100%_100%]`}
                                />
                            ) : null}

                            {/* Text */}
                            <span className="left-[41px] absolute h-[23px] top-0 [font-family:'DM_Sans-Regular',Helvetica] font-normal text-white text-lg tracking-[0] leading-[normal]">
                {item.text}
              </span>
                        </button>
                    </div>
                ))}

                {/* Footer with mascot */}
                <div className="absolute w-[136px] h-[21px] top-[1079px] left-[43px]">
                    <div
                        className="w-[29px] h-[18px] top-0 absolute left-0"
                        role="img"
                        aria-label="Cloud money mascot"
                    >
                        <img
                            className="top-0 left-0 absolute w-7 h-4"
                            alt=""
                            src={fill111}
                        />

                        <img
                            className="top-0.5 left-px absolute w-7 h-4"
                            alt=""
                            src={fill110}
                        />

                        <img
                            className="absolute w-[3px] h-[3px] top-[7px] left-2.5"
                            alt=""
                            src={leftEye}
                        />

                        <img
                            className="absolute w-[3px] h-[3px] top-[7px] left-[17px]"
                            alt=""
                            src={rightEye}
                        />

                        <img
                            className="absolute w-[11px] h-[3px] top-3 left-2.5"
                            alt=""
                            src={mouth}
                        />

                        <img
                            className="top-[5px] left-4 absolute w-0.5 h-[3px]"
                            alt=""
                            src={eyebrow}
                        />

                        <img
                            className="top-1.5 left-[13px] absolute w-0.5 h-[3px]"
                            alt=""
                            src={image}
                        />
                    </div>

                    <div className="absolute h-[21px] top-0 left-[35px] [font-family:'DM_Sans-Regular',Helvetica] font-normal text-[#a9acbb] text-base tracking-[0] leading-[normal]">
                        Cloud money
                    </div>
                </div>
            </div>
        </nav>
    );
};
