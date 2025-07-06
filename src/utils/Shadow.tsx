const TopEllipseShadow = () => (
  <div
    className=" 
   absolute
    xl:w-[1228px] xl:h-[750px]
    lg:w-[1010px] lg:h-[650px]
    md:w-[760px] md:h-[550px]
    w-[400px] h-[500px]
    lg:left-[calc(50%-614px)] top-[-30%]
    md:left-[calc(50%-414px)]
    left-[calc(50%-264px)]
    bg-[#4E5FF7]
   xl:blur-[750px] 
   lg:blur-[680px] 
   md:blur-[580px] 
   blur-[260px] 
    -z-10
    rounded-full
    scale-y-50
    transform-gpu
  "
  />
);

const RotatedEllipseShadow = () => (
  <div
    className="
    absolute
    w-[940px] h-[880px]
    bg-[#4E5FF7]
    blur-[650px]
      -z-10
    transform-gpu
  left-[calc(50%-920px+1316px)] top-[calc(50%-1040px)]
  rounded-full
  "
  ></div>
);

export { TopEllipseShadow, RotatedEllipseShadow };

// const TopEllipseShadow = () => (
//   <div
//     className="
//     absolute
//     w-[1228px] h-[124px]
//     left-[calc(50%-614px)] top-[38px]
//     bg-[#4E5FF7]
//     blur-[350px]
//     -z-10
//   "
//   ></div>
// );

// const RotatedEllipseShadow = () => (
//   <div
//     className="
//     absolute
//     w-[1440px] h-[124px]
//     left-[calc(50%-720px+1316px)] top-[1440px]
//     bg-[#4E5FF7]
//     blur-[350px]
//     -rotate-90
//     -z-10
//     transform-gpu
//   "
//   ></div>
