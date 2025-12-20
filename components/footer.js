import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-[#42a5f5] text-white py-4 shadow-inner mt-auto">
      <div className="container mx-auto px-6 lg:px-8">
        <p className="text-center text-sm text-blue-100">
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
