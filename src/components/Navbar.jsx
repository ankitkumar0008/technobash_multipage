import clsx from "clsx";
import gsap from "gsap";
import { useWindowScroll } from "react-use";
import { useEffect, useRef, useState } from "react";
import { TiLocationArrow } from "react-icons/ti";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import "./Navbar.css";
import { useTheme } from "../context/ThemeContext";

import Button from "./Button";

const navItems = ["Events", "About", "Register", "Contact"];

const NavBar = () => {
  const { isDark, toggleTheme } = useTheme();
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isIndicatorActive, setIsIndicatorActive] = useState(false);

  const audioElementRef = useRef(null);
  const navContainerRef = useRef(null);

  const { y: currentScrollY } = useWindowScroll();
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const toggleAudioIndicator = () => {
    setIsAudioPlaying((prev) => !prev);
    setIsIndicatorActive((prev) => !prev);
  };

  useEffect(() => {
    if (isAudioPlaying) {
      audioElementRef.current.play();
    } else {
      audioElementRef.current.pause();
    }
  }, [isAudioPlaying]);

  useEffect(() => {
    if (currentScrollY === 0) {
      setIsNavVisible(true);
      navContainerRef.current.classList.remove("floating-nav");
    } else if (currentScrollY > lastScrollY) {
      setIsNavVisible(false);
      navContainerRef.current.classList.add("floating-nav");
    } else if (currentScrollY < lastScrollY) {
      setIsNavVisible(true);
      navContainerRef.current.classList.add("floating-nav");
    }

    setLastScrollY(currentScrollY);
  }, [currentScrollY, lastScrollY]);

  useEffect(() => {
    gsap.to(navContainerRef.current, {
      y: isNavVisible ? 0 : -100,
      opacity: isNavVisible ? 1 : 0,
      duration: 0.2,
    });
  }, [isNavVisible]);

  return (
    <div
      ref={navContainerRef}
      className="fixed inset-x-0 top-4 z-50 h-20 border-none transition-all duration-700 sm:inset-x-6 main_black_nav"
    >
      <header className="absolute top-1/2 w-full -translate-y-1/2">
        <nav className="flex size-full items-center justify-between p-4">
          <div className="flex items-center gap-7 nav_logo">
            <a href={`/`}>
              <img src="/img/logo.png" alt="logo" className="w-20" />
            </a>
          </div>

          <div className="flex h-full items-center gap-4">
            <div className="hidden md:block">
              <a key="1" href={`/events`} className="nav_click events_technobash">
                EVENTS
              </a>
              <a key="2" href={`#about`} className="nav-hover-btn nav_click">
                About
              </a>
              <a key="3" href={`#register`} className="nav-hover-btn nav_click">
                Register
              </a>
              <a key="4" href={`#contact`} className="nav-hover-btn nav_click">
                Contact
              </a>
            </div>

            <div className="nav_mobile_register">
              <a href={`#register`} className="nav-hover-btn nav_click">
                Register
              </a>
            </div>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="ml-4 p-2 rounded-full hover:bg-opacity-20 transition-all duration-300 theme-toggle-btn"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? (
                <MdLightMode className="text-2xl text-yellow-300" />
              ) : (
                <MdDarkMode className="text-2xl text-gray-700" />
              )}
            </button>

            <button
              onClick={toggleAudioIndicator}
              className="ml-4 flex items-center space-x-0.5 music_nav"
            >
              <audio
                ref={audioElementRef}
                className="hidden"
                src="/audio/loop.mp3"
                loop
              />
              {[1, 2, 3, 4, 5, 6, 7].map((bar) => (
                <div
                  key={bar}
                  className={clsx("indicator-line", {
                    active: isIndicatorActive,
                  })}
                  style={{
                    animationDelay: `${bar * 0.1}s`,
                  }}
                />
              ))}
            </button>
          </div>
        </nav>
      </header>
    </div>
  );
};

export default NavBar;