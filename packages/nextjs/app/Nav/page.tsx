"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Hamburger Icon
const MenuIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="4" y1="6" x2="20" y2="6" />
    <line x1="4" y1="12" x2="20" y2="12" />
    <line x1="4" y1="18" x2="20" y2="18" />
  </svg>
);

// Close Icon
const XIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

// Wallet Button
const WalletConnector = () => (
  <button
    className="px-4 py-2 bg-teal-500 text-white rounded hover:bg-teal-400 transition duration-150"
    onClick={() => console.log("connect wallet")}
  >
    Connect Wallet
  </button>
);

// Navigation Tab Component
const NavTab = ({ href, children, isActive }: any) => {
  const activeClasses = isActive ? "bg-teal-600 text-white font-semibold" : "text-gray-700 hover:bg-gray-200";

  return (
    <Link href={href} className={`px-3 py-2 rounded-md text-sm transition ${activeClasses}`}>
      {children}
    </Link>
  );
};

export default function Nav() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Renders all navigation links
  const renderNavLinks = () => (
    <>
      <NavTab href="/" isActive={pathname === "/"}>
        Home
      </NavTab>
      <NavTab href="/Dashboard" isActive={pathname === "/Dashboard"}>
        Dashboard
      </NavTab>
      <NavTab href="/CreateCampaign" isActive={pathname === "/CreateCampaign"}>
        Create Campaign
      </NavTab>
      <NavTab href="/MyCampaigns" isActive={pathname === "/MyCampaigns"}>
        My Campaigns
      </NavTab>
      <NavTab href="/Profile" isActive={pathname === "/Profile"}>
        Profile
      </NavTab>
    </>
  );

  return (
    <div className="bg-white sticky top-0 z-10 shadow">
      <div className="flex justify-between items-center p-4">
        {/* Logo */}
        <Link href="/" className="font-black text-teal-500 text-3xl">
          RaiseChain
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-2 items-center">{renderNavLinks()}</div>

        {/* Desktop Wallet Button */}
        <div className="hidden md:block">
          <WalletConnector />
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-gray-800 hover:text-teal-500 transition">
            {isOpen ? <XIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-gray-50 border-t border-gray-200 p-4 space-y-3">
          <div className="flex flex-col space-y-2">{renderNavLinks()}</div>
          <div className="pt-3">
            <WalletConnector />
          </div>
        </div>
      )}
    </div>
  );
}
