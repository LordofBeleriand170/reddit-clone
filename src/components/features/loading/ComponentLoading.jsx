import React from "react";

const ComponentLoading = () => {
  return (
    <div className="flex justify-center">
      <span id="loadingComponent">
        <div className="flex items-center justify-center gap-1">
          <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0ms]" />
          <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
          <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
        </div>
      </span>
    </div>
  );
};

export default ComponentLoading;
