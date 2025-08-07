import React, { useState, useEffect } from 'react';

const ScrollToTopButton = () => {
  const [visible, setVisible] = useState(false);

  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <button
      onClick={scrollToTop}
      className={`z-50 fixed bottom-4 right-2 cursor-pointer w-12 h-12 flex items-center justify-center text-xl text-white bg-black hover:text-black hover:bg-white rounded-xl transition-all duration-300 ${visible ? "inline-block" : "hidden"} `}
    >
      ↑
    </button>
  );
};

export default ScrollToTopButton;
