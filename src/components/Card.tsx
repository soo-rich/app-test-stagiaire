import { ReactNode } from "react";

const Card = ({ children }: { children: ReactNode,  }) => {
  return (
    <div className="rounded-lg bg-white p-6 shadow transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl">
      {children}
    </div>
  );
};



export default Card