import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Loader = ({ onFinish }: { onFinish: () => void }) => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-100 flex items-center justify-center bg-[#1F27B6]"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.5, ease: "easeInOut" },
          }}
          onAnimationComplete={() => onFinish()}
        >
          <motion.svg
            id="Layer_2"
            data-name="Layer 2"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 500 436.78"
            className="w-[50px] md:w-[100px]"
            exit={{
              scale: 0,

              transition: { duration: 0.5, ease: "easeInOut" },
            }}
          >
            <title>iRater Logo</title>
            <motion.path
              d="M439.84,493.98l-141.87-233.27h-103.21,103.21c55.21,0,99.96-44.75,99.96-99.96s-44.75-99.96-99.96-99.96h-103.21"
              fill="none"
              stroke="white"
              strokeMiterlimit="10"
              strokeWidth="107"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
            <motion.line
              x1="117.07"
              y1="139.43"
              x2="117.07"
              y2="481.02"
              fill="none"
              stroke="white"
              strokeMiterlimit="10"
              strokeWidth="110"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, ease: "easeInOut", delay: 0.4 }}
            />
            <motion.line
              x1="117.07"
              y1="7.57"
              x2="117.07"
              y2="117.49"
              fill="none"
              stroke="white"
              strokeMiterlimit="10"
              strokeWidth="110"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.4, ease: "easeInOut", delay: 0.9 }}
            />
          </motion.svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;
