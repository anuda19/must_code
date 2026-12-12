import React from "react";

const Backdrop = () => {
  return (
    <>
      <div className="absolute right-[14%] top-[24%] h-[360px] w-[360px] rounded-full bg-[#FF6A14]/12 blur-[130px]" />
      <div className="absolute -left-24 bottom-[-90px] h-[300px] w-[340px] rounded-full bg-[#FF6A14]/8 blur-[120px]" />
    </>
  );
};

export default Backdrop;
