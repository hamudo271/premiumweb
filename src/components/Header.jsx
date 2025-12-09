import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function Header() {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [scrollbarWidth, setScrollbarWidth] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 메뉴 열릴 때 스크롤 방지 및 스크롤바 너비 보정
  useEffect(() => {
    if (isMenuOpen) {
      const width = window.innerWidth - document.documentElement.clientWidth;
      setScrollbarWidth(width);
      document.body.style.overflow = "hidden";
      document.body.style.paddingRight = `${width}px`;
    } else {
      setScrollbarWidth(0);
      document.body.style.overflow = "unset";
      document.body.style.paddingRight = "0px";
    }
    return () => {
      document.body.style.overflow = "unset";
      document.body.style.paddingRight = "0px";
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setActiveDropdown(null);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setActiveDropdown(null);
  };

  const toggleDropdown = (idx) => {
    setActiveDropdown(activeDropdown === idx ? null : idx);
  };

  // 상위/하위 카테고리 구조
  const menuItems = [
    { to: "/about", label: "프리미엄웹 소개" },
    {
      label: "서비스 소개",
      hasDropdown: true,
      dropdown: [
        { to: "/service-web", label: "홈페이지 제작" },
        { to: "/service-renewal", label: "홈페이지 리뉴얼" },
        { to: "/service-manage", label: "관리 대행" },
      ],
    },
    {
      label: "업종별 제안",
      hasDropdown: true,
      dropdown: [
        { to: "/proposal-shopping", label: "쇼핑몰" },
        { to: "/proposal-hospital", label: "병원" },
      ],
    },
    { to: "/portfolio", label: "포트폴리오" },
    {
      label: "패키지",
      hasDropdown: true,
      dropdown: [
        { to: "/store", label: "유지보수" },
        { to: "/store-addon", label: "추가기능" },
      ],
    },
    { to: "/faq", label: "고객지원" },
    { to: "/column", label: "칼럼" },
  ];

  const location = useLocation();
  const isHome = location.pathname === "/";
  // Sub-pages always show white header (scrolled state styled), Home shows it only when scrolled
  // Also force white header (with dark text/button) when menu is open so close button is visible
  const shouldShowWhiteHeader = !isHome || isScrolled || isMenuOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 border-b ${
          shouldShowWhiteHeader
            ? "bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-gray-200 dark:border-gray-800 shadow-sm py-4"
            : "bg-transparent border-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center shrink-0">
              <Link
                to="/"
                className="group flex items-center"
                onClick={closeMenu}
              >
                <span
                  className={`text-2xl font-black tracking-tight transition-all duration-300 ${
                    shouldShowWhiteHeader
                      ? "text-primary-700 dark:text-white"
                      : "text-white"
                  }`}
                >
                  PREMIUM WEB
                </span>
              </Link>
            </div>

            {/* Desktop Navigation Removed for Hamburger Menu Style */}
            <div className="hidden xl:flex flex-1 items-center justify-end gap-4 px-8">
              <Link
                to="/contact"
                className={`px-6 py-2 text-sm font-bold rounded-full transition-all duration-300
                  ${
                    shouldShowWhiteHeader
                      ? "bg-primary-700 text-white hover:bg-primary-800"
                      : "bg-white text-primary-900 hover:bg-gray-100 dark:bg-primary-600 dark:text-white dark:hover:bg-primary-700"
                  }
                `}
              >
                상담신청
              </Link>
            </div>

            {/* Right Controls (Theme Toggle & Hamburger) */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Theme Toggle Button */}
              <button
                className={`w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300
                  ${
                    shouldShowWhiteHeader
                      ? "text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                      : "text-white/90 hover:bg-white/10"
                  }
                `}
                onClick={toggleTheme}
                aria-label="테마 변경"
              >
                {theme === "dark" ? (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                    />
                  </svg>
                )}
              </button>

              {/* Hamburger Button */}
              <button
                className={`w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-300
                  ${
                    shouldShowWhiteHeader
                      ? "text-gray-900 dark:text-white"
                      : "text-white"
                  }
                `}
                onClick={toggleMenu}
                aria-label="navigation menu"
                aria-expanded={isMenuOpen}
              >
                <div className="w-6 h-5 relative flex flex-col justify-between items-center">
                  <span
                    className={`absolute w-full h-[2px] bg-current transform transition-all duration-300
                      ${
                        isMenuOpen
                          ? "top-1/2 -translate-y-1/2 rotate-45"
                          : "top-0"
                      }
                    `}
                  ></span>
                  <span
                    className={`absolute w-full h-[2px] bg-current top-1/2 -translate-y-1/2 transition-opacity duration-300
                      ${isMenuOpen ? "opacity-0" : "opacity-100"}
                    `}
                  ></span>
                  <span
                    className={`absolute w-full h-[2px] bg-current transform transition-all duration-300
                      ${
                        isMenuOpen
                          ? "top-1/2 -translate-y-1/2 -rotate-45"
                          : "bottom-0"
                      }
                    `}
                  ></span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full Screen Navigation Menu - Simplified */}
      <nav
        className={`nav-fullscreen fixed inset-0 z-[90] bg-white dark:bg-gray-900 transition-opacity duration-300
          ${
            isMenuOpen
              ? "opacity-100 visible"
              : "opacity-0 invisible pointer-events-none"
          }
        `}
      >
        <div className="container mx-auto px-4 h-full flex flex-col justify-center">
          <ul className="space-y-6">
            {menuItems.map((item, idx) => (
              <li
                key={idx}
                className="border-b border-gray-100 dark:border-gray-800 pb-4 last:border-0 hover:pl-4 transition-all duration-300"
              >
                {item.hasDropdown ? (
                  <div>
                    <button
                      onClick={() => toggleDropdown(idx)}
                      className="flex items-center gap-3 w-full text-2xl font-bold text-gray-900 dark:text-white group text-left"
                    >
                      {item.label}
                      <svg
                        className={`w-5 h-5 text-gray-400 transform transition-transform duration-300 ${
                          activeDropdown === idx ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        activeDropdown === idx ? "max-h-60 mt-4" : "max-h-0"
                      }`}
                    >
                      <div className="pl-4 space-y-3 border-l-2 border-primary-500">
                        {item.dropdown.map((sub, subIdx) => (
                          <Link
                            key={subIdx}
                            to={sub.to}
                            onClick={closeMenu}
                            className="block text-lg text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-white"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    to={item.to}
                    onClick={closeMenu}
                    className="block text-2xl font-bold text-gray-900 dark:text-white hover:text-primary-700 dark:hover:text-primary-400"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Header;
