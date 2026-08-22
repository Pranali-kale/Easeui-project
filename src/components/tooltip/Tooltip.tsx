import React, { useState } from "react";

interface TooltipProps {
  text: string;
  position?: "top" | "bottom" | "left" | "right";
  variant?: "dark" | "light";
  children: React.ReactNode;
}

const Tooltip: React.FC<TooltipProps> = ({
  text,
  position = "top",
  variant = "dark",
  children,
}) => {
  const [visible, setVisible] = useState(false);

  const positionClasses = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  };

  const variantClasses = {
    dark: "bg-gray-900 text-white",
    light: "bg-white text-gray-900 border border-gray-200 shadow-md",
  };

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}

      {visible && (
        <div
          className={`
            absolute z-50
            whitespace-nowrap
            rounded-md
            px-3 py-2
            text-sm
            shadow-lg
            ${positionClasses[position]}
            ${variantClasses[variant]}
          `}
        >
          {text}
        </div>
      )}
    </div>
  );
};


Tooltip.displayName = "Tooltip";

export { Tooltip };