import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQItem {
  question: string;
  answer: string;
  callNumber: number;
}

const FAQ_DATA: FAQItem[] = [
  {
    question: "How long until we deliver your first blog post?",
    callNumber: 1,
    answer:
      "Really boy law county she unable her sister. Feet you off its like like six. Among sex are leave law built now. In built table in an rapid blush. Merits behind on afraid or warmly.",
  },
  {
    question: "How long until we deliver your first blog post?",
    callNumber: 2,
    answer:
      "Really boy law county she unable her sister. Feet you off its like like six. Among sex are leave law built now. In built table in an rapid blush. Merits behind on afraid or warmly.",
  },
  {
    question: "How long until we deliver your first blog post?",
    callNumber: 3,
    answer:
      "Really boy law county she unable her sister. Feet you off its like like six. Among sex are leave law built now. In built table in an rapid blush. Merits behind on afraid or warmly.",
  },
  {
    question: "How long until we deliver?",
    callNumber: 4,
    answer:
      "Really boy law county she unable her sister. Feet you off its like like six. Among sex are leave law built now. In built table in an rapid blush. Merits behind on afraid or warmly.",
  },
  {
    question: "How long until we deliver your first blog post?",
    callNumber: 5,
    answer:
      "Really boy law county she unable her sister. Feet you off its like like six. Among sex are leave law built now. In built table in an rapid blush. Merits behind on afraid or warmly.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section-spacing overflow-hidden">
      <div className="section-container relative flex flex-col gap-lg">
        <div className="flex flex-col gap-sm">
          <span className="section-badge">FAQ</span>
          <div className="flex flex-col gap-md">
            <h2 className="section-title">Frequently Ask Questions</h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-6">
            {FAQ_DATA.slice(0, Math.ceil(FAQ_DATA.length / 2)).map((item) => (
              <div
                key={item.callNumber}
                className="bg-white w-full rounded-xl shadow-md p-6 cursor-pointer"
                onClick={() => toggleFAQ(item.callNumber)}
              >
                <div className="flex items-center justify-center h-7">
                  <div className="grid items-start gap-4 grid-cols-[5%_1fr]  w-full">
                    <span
                      className={`text-2xl ${
                        openIndex === item.callNumber
                          ? "text-primary"
                          : "text-black"
                      }  font-bold flex justify-center items-center h-full`}
                    >
                      <p className="m-0 p-0">
                        {openIndex === item.callNumber ? "−" : "+"}
                      </p>
                    </span>
                    <div className="w-full h-full flex justify-start items-center">
                      <p className="text-[15px] md:text-[17px] m-0 p-0 text-start font-semibold text-[#1d1e25] leading-snug">
                        {item.question}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="grid items-start gap-4 grid-cols-[5%_1fr] w-full">
                  <span />
                  <AnimatePresence initial={false}>
                    {openIndex === item.callNumber && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className=" text-start mt-4 text-[15px] text-gray-600 overflow-hidden"
                      >
                        {item.answer}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-6">
            {FAQ_DATA.slice(Math.ceil(FAQ_DATA.length / 2)).map((item) => (
              <div
                key={item.callNumber}
                className="bg-white w-full rounded-xl shadow-md p-6 cursor-pointer" // ✅ Added self-start here
                onClick={() => toggleFAQ(item.callNumber)}
              >
                <div className="flex items-center justify-center h-7">
                  <div className="grid items-start gap-4 grid-cols-[5%_1fr]  w-full">
                    <span
                      className={`text-2xl ${
                        openIndex === item.callNumber
                          ? "text-primary"
                          : "text-black"
                      }  font-bold flex justify-center items-center h-full`}
                    >
                      <p className="m-0 p-0">
                        {openIndex === item.callNumber ? "−" : "+"}
                      </p>
                    </span>
                    <div className="w-full h-full flex justify-start items-center">
                      <p className="text-[15px] md:text-[17px] m-0 p-0 text-start font-semibold text-[#1d1e25] leading-snug">
                        {item.question}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="grid items-start gap-4 grid-cols-[5%_1fr] w-full">
                  <span />
                  <AnimatePresence initial={false}>
                    {openIndex === item.callNumber && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className=" text-start mt-4 text-[15px] text-gray-600 overflow-hidden"
                      >
                        {item.answer}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
