import { motion } from "motion/react";
import svgPaths from "../../imports/SplashScreen/svg-u5wcuc2esz";
import imgSplashScreen from "../../imports/SplashScreen/ece298d0ec2c16f10310d45724b276a6035cb503.png";
import imgThrophyMain from "../../imports/SplashScreen/a430bf9f3536059f6996b77f759a219f24d06eb4.png";
import { imgThrophyOuter } from "../../imports/SplashScreen/svg-v9ex3";

// Arrow animation data from motion-context.json
const arrowData = [
  { name: "A 1",  color: "#861F15", scaleEnd: 8,   times: [0, 0.3996, 0.5527, 1], hasOvershoot: false },
  { name: "A 2",  color: "#E22304", scaleEnd: 8,   times: [0, 0.4377, 0.5908, 1], hasOvershoot: false },
  { name: "A 3",  color: "#FF560C", scaleEnd: 8,   times: [0, 0.4769, 0.63,   1], hasOvershoot: false },
  { name: "A 4",  color: "#005C4F", scaleEnd: 8.5, times: [0, 0.495,  0.66,   0.765, 1], hasOvershoot: true,  mid: 7.6 },
  { name: "A 5",  color: "#00CC65", scaleEnd: 8.5, times: [0, 0.5145, 0.6796, 0.774, 1], hasOvershoot: true,  mid: 6.5 },
  { name: "A 6",  color: "#B7EB2E", scaleEnd: 8.5, times: [0, 0.5352, 0.7002, 0.7826, 1], hasOvershoot: true, mid: 5.5 },
  { name: "A 7",  color: "#22318C", scaleEnd: 8.5, times: [0, 0.554,  0.7191, 0.8015, 1], hasOvershoot: true, mid: 4.9 },
  { name: "A 8",  color: "#3F65FA", scaleEnd: 8.5, times: [0, 0.572,  0.737,  0.8112, 1], hasOvershoot: true, mid: 4.5 },
  { name: "A 9",  color: "#8EBBFA", scaleEnd: 8.5, times: [0, 0.5923, 0.7191, 0.8276, 1], hasOvershoot: true, mid: 4.1 },
  { name: "A 10", color: "#861F15", scaleEnd: 8.5, times: [0, 0.6043, 0.7285, 0.8318, 1], hasOvershoot: true, mid: 3.7 },
  { name: "A 11", color: "#E22304", scaleEnd: 8.5, times: [0, 0.6114, 0.7348, 0.8318, 1], hasOvershoot: true, mid: 3.5 },
  { name: "A 12", color: "#FF560C", scaleEnd: 8.5, times: [0, 0.6209, 0.7508, 0.8447, 1], hasOvershoot: true, mid: 3.1 },
  { name: "A 13", color: "#005C4F", scaleEnd: 8.5, times: [0, 0.6306, 0.767,  0.8571, 1], hasOvershoot: true, mid: 2.7 },
  { name: "A 14", color: "#00CC65", scaleEnd: 8.5, times: [0, 0.6408, 0.7833, 0.8678, 1], hasOvershoot: true, mid: 2.3 },
  { name: "A 15", color: "#B7EA2D", scaleEnd: 8.5, times: [0, 0.6498, 0.7973, 0.876,  1], hasOvershoot: true, mid: 1.9 },
  { name: "A 16", color: "#22318C", scaleEnd: 8.5, times: [0, 0.6581, 0.8112, 0.8846, 1], hasOvershoot: true, mid: 1.5 },
  { name: "A 17", color: "#3F65FA", scaleEnd: 6.5, times: [0, 0.8132, 0.9663, 1], hasOvershoot: false },
  { name: "A 18", color: "#8EBBFB", scaleEnd: 6,   times: [0, 0.8175, 0.9706, 1], hasOvershoot: false },
  { name: "A 19", color: "#861F15", scaleEnd: 5,   times: [0, 0.8214, 0.9745, 1], hasOvershoot: false },
  { name: "A 20", color: "#E22304", scaleEnd: 4,   times: [0, 0.8264, 0.9795, 1], hasOvershoot: false },
  { name: "A 21", color: "#FF560C", scaleEnd: 3,   times: [0, 0.83,   0.9831, 1], hasOvershoot: false },
  { name: "A 22", color: "#005C4F", scaleEnd: 2.5, times: [0, 0.8375, 0.9906, 1], hasOvershoot: false },
  { name: "A 23", color: "#00CC65", scaleEnd: 2,   times: [0, 0.8447, 0.9977, 1], hasOvershoot: false },
  { name: "A 24", color: "#B7EB2E", scaleEnd: 1.5, times: [0, 0.8521, 0.9483, 0.9999, 1], hasOvershoot: false },
  { name: "A 25", color: "#22318C", scaleEnd: 1.2, times: [0, 0.8622, 0.9584, 0.9999, 1], hasOvershoot: false },
];

function ArrowShape({ color, fill }: { color: string; fill: string }) {
  return (
    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 296 470">
      <path d={svgPaths.p3b3b2b40} fill={fill} />
      <path d={svgPaths.p2db4a580} fill={fill} />
      <path d={svgPaths.p1c5b8700} fill={fill} />
      <path d={svgPaths.p37614300} fill={fill} />
      <path d={svgPaths.p10616980} fill={fill} />
      <path d={svgPaths.p346198f0} fill={fill} />
    </svg>
  );
}

function Arrows() {
  return (
    <>
      {arrowData.map((a) => {
        const scaleValues = a.hasOvershoot
          ? [0, 0, a.mid!, a.scaleEnd, a.scaleEnd]
          : [0, 0, a.scaleEnd, a.scaleEnd];

        const ease = a.hasOvershoot
          ? ["linear", [0, 0.014, 0.365, 1], [0.3, -0.05, 0.7, -0.5], "linear"]
          : ["linear", [0, 0.014, 0.365, 1], "linear"];

        return (
          <motion.div
            key={a.name}
            className="absolute h-[470px] w-[296px]"
            style={{ left: 846, top: 765 }}
            data-name={a.name}
            initial={{ scaleX: 0, scaleY: 0 }}
            animate={{ scaleX: scaleValues, scaleY: scaleValues }}
            transition={{
              scaleX: { duration: 5.2, times: a.times, ease, repeat: Infinity },
              scaleY: { duration: 5.2, times: a.times, ease, repeat: Infinity },
            }}
          >
            <ArrowShape color={a.color} fill={a.color} />
          </motion.div>
        );
      })}
    </>
  );
}

function S6() {
  // S6 = bottom-rounded strips at top-[1158.49px] left-[846px]
  const strips = [
    {
      color: "#e22304",
      times: [0, 0.2481, 0.3246, 1],
    },
    {
      color: "#3c65fc",
      times: [0, 0.256, 0.3325, 1],
    },
    {
      color: "#00cb69",
      times: [0, 0.2629, 0.3394, 1],
    },
    {
      color: "white",
      times: [0, 0.2708, 0.3473, 1],
    },
  ];

  return (
    <>
      {strips.map(({ color, times }) => (
        <motion.div
          key={color}
          className="absolute h-[76.349px] left-[846px] top-[1158.49px] w-[296px]"
          style={{ backgroundColor: color }}
          initial={{ borderBottomLeftRadius: 0, borderBottomRightRadius: 0, scaleX: 0, x: -195, y: 0 }}
          animate={{
            borderBottomLeftRadius: [0, 0, 150, 150],
            borderBottomRightRadius: [0, 0, 150, 150],
            scaleX: [0, 0, 1, 1],
            x: [-195, -195, 0, 0],
          }}
          transition={{
            borderBottomLeftRadius: { duration: 5.2, times, ease: ["linear", "easeInOut", "linear"], repeat: Infinity },
            borderBottomRightRadius: { duration: 5.2, times, ease: ["linear", "easeInOut", "linear"], repeat: Infinity },
            scaleX: { duration: 5.2, times, ease: ["linear", "easeInOut", "linear"], repeat: Infinity },
            x: { duration: 5.2, times, ease: ["linear", "easeInOut", "linear"], repeat: Infinity },
          }}
        />
      ))}
    </>
  );
}

function S5() {
  // S5 = top-right-rounded strips at top-[1082.14px] left-[846px]
  const strips = [
    { color: "#e22304", times: [0, 0.2189, 0.296,  1] },
    { color: "#3c65fc", times: [0, 0.2258, 0.3029, 1] },
    { color: "#00cb69", times: [0, 0.2335, 0.3106, 1] },
    { color: "white",   times: [0, 0.241,  0.3182, 1] },
  ];

  return (
    <>
      {strips.map(({ color, times }) => (
        <motion.div
          key={color}
          className="absolute h-[76.349px] left-[846px] top-[1082.14px] w-[296px]"
          style={{ backgroundColor: color }}
          initial={{ borderTopRightRadius: 0, scaleX: 0, x: -195, y: 0 }}
          animate={{
            borderTopRightRadius: [0, 0, 150, 150],
            scaleX: [0, 0, 1, 1],
            x: [-195, -195, 0, 0],
          }}
          transition={{
            borderTopRightRadius: { duration: 5.2, times, ease: ["linear", "easeInOut", "linear"], repeat: Infinity },
            scaleX: { duration: 5.2, times, ease: ["linear", "easeInOut", "linear"], repeat: Infinity },
            x: { duration: 5.2, times, ease: ["linear", "easeInOut", "linear"], repeat: Infinity },
          }}
        />
      ))}
    </>
  );
}

function S4() {
  // S4 = custom-shaped strips at top-[1005.79px] left-[846px]
  const strips = [
    { color: "#E22304", times: [0, 0.1888, 0.2658, 1], xInit: -195 },
    { color: "#3C65FC", times: [0, 0.1956, 0.2725, 1], xInit: -195 },
    { color: "#00CB69", times: [0, 0.2033, 0.2802, 1], xInit: -195 },
    { color: "white",   times: [0, 0.2115, 0.2885, 1], xInit: -185, xEase: ["linear", [0.244, -0.009, 0.4, -0.296], "linear"] as any },
  ];

  return (
    <>
      {strips.map(({ color, times, xInit, xEase }) => (
        <motion.div
          key={color}
          className="absolute h-[76.349px] left-[846px] top-[1005.79px] w-[296px]"
          initial={{ scaleX: 0, x: xInit }}
          animate={{ scaleX: [0, 0, 1, 1], x: [xInit, xInit, 0, 0] }}
          transition={{
            scaleX: { duration: 5.2, times, ease: ["linear", "easeInOut", "linear"], repeat: Infinity },
            x: { duration: 5.2, times, ease: xEase ?? ["linear", "easeInOut", "linear"], repeat: Infinity },
          }}
        >
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 296 76.3486">
            <path d={svgPaths.p1b3ec600} fill={color} />
          </svg>
        </motion.div>
      ))}
    </>
  );
}

function S3() {
  // S3 = rectangular strips at top-[917.7px] left-[846px]
  const strips = [
    { color: "#E22304", times: [0, 0.1565, 0.2335, 1], xInit: -192.664 },
    { color: "#3C65FC", times: [0, 0.1641, 0.241,  1], xInit: -192.664 },
    { color: "#00CB69", times: [0, 0.1717, 0.2486, 1], xInit: -192.664 },
    { color: "white",   times: [0, 0.18,   0.2569, 1], xInit: -192.664, xEase: ["linear", [0.179, -0.022, 0.473, -0.309], "linear"] as any },
  ];

  return (
    <>
      {strips.map(({ color, times, xInit, xEase }) => (
        <motion.div
          key={color}
          className="absolute h-[76.349px] left-[846px] top-[917.7px] w-[296px]"
          initial={{ scaleX: 0, x: xInit }}
          animate={{ scaleX: [0, 0, 1, 1], x: [xInit, xInit, 0, 0] }}
          transition={{
            scaleX: { duration: 5.2, times, ease: ["linear", "easeInOut", "linear"], repeat: Infinity },
            x: { duration: 5.2, times, ease: xEase ?? ["linear", "easeInOut", "linear"], repeat: Infinity },
          }}
        >
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 296 76.3486">
            <path d="M296 0V76.3486H0V0H296Z" fill={color} />
          </svg>
        </motion.div>
      ))}
    </>
  );
}

function S2() {
  // S2 = angled strips at top-[841.35px] left-[651px] - slides RIGHT
  const strips = [
    { color: "#E22304", times: [0, 0.1265, 0.2035, 1], xTimes: [0, 0.1263, 0.2035, 1] },
    { color: "#3C65FC", times: [0, 0.134,  0.211,  1], xTimes: [0, 0.1338, 0.211,  1] },
    { color: "#00CB69", times: [0, 0.1412, 0.2181, 1], xTimes: [0, 0.141,  0.2181, 1] },
    {
      color: "white",
      times: [0, 0.1489, 0.2258, 1],
      xTimes: [0, 0.1486, 0.1487, 0.2258, 1],
      xValues: [9.996, 9.996, 0, 195, 195],
      xEase: ["linear", "linear", [0.299, 0.081, 0.379, -0.383], "linear"] as any,
    },
  ];

  return (
    <>
      {strips.map(({ color, times, xTimes, xValues, xEase }) => (
        <motion.div
          key={color}
          className="absolute h-[76.349px] left-[651px] top-[841.35px] w-[296px]"
          initial={{ scaleX: 0, x: 0, y: 0 }}
          animate={{
            scaleX: [0, 0, 1, 1],
            x: xValues ?? [0, 0, 195, 195],
          }}
          transition={{
            scaleX: { duration: 5.2, times, ease: ["linear", "easeInOut", "linear"], repeat: Infinity },
            x: { duration: 5.2, times: xTimes ?? times, ease: xEase ?? ["linear", "easeInOut", "linear"], repeat: Infinity },
          }}
        >
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 296 76.3486">
            <path d={svgPaths.p32b2d600} fill={color} />
          </svg>
        </motion.div>
      ))}
    </>
  );
}

function S1() {
  // S1 = top-rounded strips at top-[765px] left-[846px]
  const strips = [
    { color: "#E22304", times: [0, 0.0962, 0.1733, 1], xInit: -195 },
    { color: "#3C65FC", times: [0, 0.1031, 0.1802, 1], xInit: -195 },
    { color: "#00CB69", times: [0, 0.1106, 0.1877, 1], xInit: -195 },
    { color: "white",   times: [0, 0.1185, 0.1956, 1], xInit: -185, xEase: ["linear", [0.192, -0.026, 0.544, -0.197], "linear"] as any },
  ];

  return (
    <>
      {strips.map(({ color, times, xInit, xEase }) => (
        <motion.div
          key={color}
          className="absolute h-[84px] left-[846px] top-[765px] w-[296px]"
          initial={{ scaleX: 0, x: xInit }}
          animate={{ scaleX: [0, 0, 1, 1], x: [xInit, xInit, 0, 0] }}
          transition={{
            scaleX: { duration: 5.2, times, ease: ["linear", "easeInOut", "linear"], repeat: Infinity },
            x: { duration: 5.2, times, ease: xEase ?? ["linear", "easeInOut", "linear"], repeat: Infinity },
          }}
        >
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 296 84">
            <path d={svgPaths.pdbee900} fill={color} />
          </svg>
        </motion.div>
      ))}
    </>
  );
}

function ThrophyOuter() {
  return (
    <div
      className="absolute h-[300.661px] left-[936.9px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-40.404px_-31.977px] mask-size-[193.044px_377.397px] top-[856.48px] w-[122.192px]"
      style={{ maskImage: `url("${imgThrophyOuter}")` }}
    >
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgThrophyMain} />
    </div>
  );
}

function FifaAnimationFigma() {
  return (
    <div
      className="absolute bg-black overflow-clip"
      style={{
        width: 2039,
        height: 2000,
        left: "50%",
        top: "50%",
        transform: "translate(-994px, -1000px)",
      }}
    >
      <Arrows />

      {/* Strips */}
      <S6 />
      <S5 />
      <S4 />
      <S3 />
      <S2 />
      <S1 />

      {/* Trophy group */}
      <motion.div
        className="absolute"
        style={{ left: 651, top: 765, width: 491, height: 470, transformOrigin: "66.585% 50.01%" }}
        initial={{ scaleX: 1, scaleY: 1 }}
        animate={{ scaleX: [1, 1, 0.95, 1, 1], scaleY: [1, 1, 0.95, 1, 1] }}
        transition={{
          scaleX: { duration: 5.2, times: [0, 0.3846, 0.4227, 0.4619, 1], ease: ["linear", [0.5, 0, 0.5, 1], [0.5, 0, 0.5, 1], "linear"], repeat: Infinity },
          scaleY: { duration: 5.2, times: [0, 0.3846, 0.4227, 0.4619, 1], ease: ["linear", [0.5, 0, 0.5, 1], [0.5, 0, 0.5, 1], "linear"], repeat: Infinity },
        }}
      >
        {/* Mask fill */}
        <div className="absolute" style={{ left: 933.6 - 651, top: 848.94 - 765, width: 120.044, height: 304.396 }}>
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 120.044 304.396">
            <path d={svgPaths.p386df700} fill="black" />
          </svg>
        </div>
        {/* Trophy main */}
        <motion.div
          className="absolute"
          style={{ left: 931 - 651, top: 849 - 765, width: 126, height: 309 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0, 1, 1] }}
          transition={{
            opacity: { duration: 5.2, times: [0, 0.0483, 0.4619, 1], ease: ["linear", [0.5, 0, 0.5, 1], "linear"], repeat: Infinity },
          }}
        >
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgThrophyMain} />
        </motion.div>
        {/* Trophy outer glow */}
        <div
          className="absolute mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-40.404px_-31.977px] mask-size-[193.044px_377.397px]"
          style={{
            left: 936.9 - 651,
            top: 856.48 - 765,
            width: 122.192,
            height: 300.661,
            maskImage: `url("${imgThrophyOuter}")`,
          }}
        >
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgThrophyMain} />
        </div>
      </motion.div>
    </div>
  );
}

export default function SplashScreenAnimated() {
  return (
    <div className="relative w-full h-full overflow-hidden bg-black">
      <img
        alt=""
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgSplashScreen}
      />
      <FifaAnimationFigma />
    </div>
  );
}
