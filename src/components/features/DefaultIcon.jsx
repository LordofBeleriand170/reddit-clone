import React from "react";

const DefaultIcon = ({ size }) => {
  return (
    <div className="flex items-center justify-center">
      <span className={`font-bold text-white ${size}`}>r/</span>
    </div>
  );
};

export default DefaultIcon;
