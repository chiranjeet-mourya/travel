import React from "react";

const Loader = () => {
  return (
    <>
      <div className="fixed inset-0 bg-[#0F172A] flex items-center justify-center z-[9999]">
        <div className="loader"></div>
      </div>
    </>
  );
};

export default Loader;
