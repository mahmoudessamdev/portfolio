"use client";
import { useState, useEffect, useCallback } from "react";
import { useWindowSize } from "react-use";
import { Menu } from "react-feather";
import Link from "next/link";

const NAV_ITEMS = [
  { id: "home", label: "Hero" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const MOBILE_BREAKPOINT = 1024;

function NavItem({ id, label, isActive, onClick, navStyle }) {
  return (
    <li className={navStyle(id)} onClick={() => onClick(id)}>
      {label}
    </li>
  );
}

function NavList({ items, isActive, onClick, navStyle }) {
  return (
    <ul className="flex flex-col gap-4 text-white">
      {items.map(({ id, label }) => (
        <NavItem
          key={id}
          id={id}
          label={label}
          isActive={isActive}
          onClick={onClick}
          navStyle={navStyle}
        />
      ))}
    </ul>
  );
}

function NavBar({ navigation }) {
  const [isActive, setIsActive] = useState("home");
  const [isMobileView, setIsMobileView] = useState(false);
  const [menu, setMenu] = useState(false);
  const windowSize = useWindowSize();

  const navStyle = useCallback(
    (isActiveValue) => {
      return `bg-blue-600 rounded-xl hover:bg-blue-700 text-center transition-all duration-300 px-4 py-2 hover:scale-110 ${
        isActive === isActiveValue
          ? "bg-white text-black font-semibold hover:opacity-80 scale-110 hover:bg-white"
          : ""
      }`;
    },
    [isActive]
  );

  const handleNavClick = useCallback(
    (value) => {
      setIsActive(value);
      navigation(value);
    },
    [navigation]
  );

  const handleMenu = useCallback(() => {
    setMenu((prev) => !prev);
  }, []);

  useEffect(() => {
    setIsMobileView(windowSize.width < MOBILE_BREAKPOINT);
  }, [windowSize.width]);

  return (
    <div className="lg:flex-1/12 flex lg:flex-col p-4 lg:h-lvh lg:max-w-[250px] border-0 border-r-2 gap-4 border-gray-700 border-solid">
      <Link
        href={"/"}
        className="text-xl font-bold text-gray-800 dark:text-white"
      >
        Mahmoud<span className="text-blue-600">Essam</span>
      </Link>

      {isMobileView ? (
        <div>
          <Menu onClick={handleMenu} className="cursor-pointer" />
          {menu && (
            <div className="lg:hidden bg-white dark:bg-gray-900 py-4 px-4 absolute shadow-md">
              <NavList
                items={NAV_ITEMS}
                isActive={isActive}
                onClick={handleNavClick}
                navStyle={navStyle}
              />
            </div>
          )}
        </div>
      ) : (
        <NavList
          items={NAV_ITEMS}
          isActive={isActive}
          onClick={handleNavClick}
          navStyle={navStyle}
        />
      )}
    </div>
  );
}

export default NavBar;
