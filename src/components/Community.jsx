import React from "react";
import { ContentViewSection } from "./ContentViewSection";
import { HeaderSection } from "./HeaderSection";
import { NavigationSection } from "./NavigationSection";
import headerSeprator from "./header-seprator.svg";
import image2 from "./image-2.svg";
import sidebarSeprator from "./sidebar-seprator.svg";

export const Screen = () => {
    return (
        <div className="bg-[#f8f9fd] grid justify-items-center [align-items:start] w-screen">
            <div className="bg-[#f8f9fd] w-[1728px] h-[1117px] relative">
                <div className="absolute w-[1503px] h-[1117px] top-0 left-[225px]">
                    <div className="absolute w-[1503px] h-[1117px] top-0 left-0">
                        <img
                            className="absolute w-px h-[1117px] top-0 left-0"
                            alt="Sidebar seprator"
                            src={sidebarSeprator}
                        />

                        <img
                            className="absolute w-[1503px] h-px top-[65px] left-0"
                            alt="Header seprator"
                            src={headerSeprator}
                        />

                        <HeaderSection />
                    </div>

                    <img
                        className="absolute w-[7px] h-[1035px] top-[73px] left-[1490px]"
                        alt="Image"
                        src={image2}
                    />

                    <ContentViewSection />
                </div>

                <NavigationSection />
            </div>
        </div>
    );
};
