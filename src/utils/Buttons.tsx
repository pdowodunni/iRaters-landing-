import type { ReactNode } from "react";

export default function Button({
  children,
  onClick,
  className = "",
  varient,
}: {
  children: ReactNode;
  onClick: () => void;
  className: string;
  varient: "outline" | "fill";
}) {
  return (
    <button
      onClick={onClick}
      className={`
      ${
        varient === "outline" &&
        `box-border flex flex-row justify-center items-center
      bg-[#F4F6FA] border border-[#1F27B6]
      shadow-[inset_0px_5.33333px_8px_rgba(255,255,255,0.4)]
      rounded-[10.0758px]
      flex-none order-1 flex-grow-0
      text-[#1F27B6]`
      }
        ${
          varient === "fill" &&
          `flex justify-center items-center 
        bg-[#1F27B6] shadow-[inset_0px_3.875px_7.75px_rgba(255,255,255,0.3)] rounded-[10.0758px] 
        text-white`
        }
        ${className}
      `}
    >
      {children}
    </button>
  );
}

// w-[198px] h-[66px]
