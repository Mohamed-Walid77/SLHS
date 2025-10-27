import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center p-4 md:p-6 bg-[var(--header-bg)] backdrop-blur-sm rounded-xl shadow-lg transition-all duration-500">
      <h1 className="text-3xl md:text-5xl font-bold text-[var(--text-primary)] transition-all duration-500">
        Safe-Landing from heights System
      </h1>
      <p className="mt-2 text-md md:text-lg text-[var(--text-secondary)] transition-all duration-500">
        Choose height, simulate a fall, and see how our safety system saves lives.
      </p>
    </header>
  );
};

export default Header;