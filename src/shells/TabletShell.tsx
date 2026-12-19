import React from "react";
import {Footer} from "../components/Footer";
import {Navbar} from "../components/Navbar";

interface TabletShellProps {
  children: React.ReactNode;
}

export const TabletShell: React.FC<TabletShellProps> = ({children}) => {
  return (
    <div
      data-shell="tablet"
      className="relative min-h-screen flex flex-col selection:bg-[#F47B20] selection:text-white"
    >
      <Navbar />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
};
