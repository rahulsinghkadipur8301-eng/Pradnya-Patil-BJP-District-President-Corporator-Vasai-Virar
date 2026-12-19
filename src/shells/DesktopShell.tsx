import React from "react";
import {Footer} from "../components/Footer";
import {Navbar} from "../components/Navbar";

interface DesktopShellProps {
  children: React.ReactNode;
}

export const DesktopShell: React.FC<DesktopShellProps> = ({children}) => {
  return (
    <div data-shell="desktop" className="relative min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
};
