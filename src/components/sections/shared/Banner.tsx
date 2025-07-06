import Button from "../../../utils/Buttons";
import { AppleIcon, GooglePlayIcon } from "../../icons";

const Banner = () => {
  return (
    <section
      className="relative section-spacing section-container"
      id="download"
    >
      <div className="relative max-w-[1100px] min-h-[590px] mx-auto flex flex-col md:flex-row gap-4 xl:gap-10 bg-[#020E63] rounded-3xl justify-end md:justify-center text-white z-[0] px-0 md:px-6 items-center md:items-stretch">
        {/* <------------BACKGROUND STUFF ------------> */}
        <div className="w-full h-full absolute top-0 z-[-1] rounded-3xl overflow-hidden">
          <div className="w-full h-full relative">
            <img
              src="/images/png/left.png"
              alt="abstract left"
              className="absolute top-0 left-0 no-select"
            />
            <img
              src="/images/png/right.png"
              alt="abstract right"
              className="absolute bottom-0 right-0 no-select"
            />
          </div>
        </div>
        {/* <------------BACKGROUND STUFF ------------> */}
        <div className="text-center md:text-left max-w-xl md:min-w-[300px] flex items-center justify-center md:items-end order-2 md:order-1">
          <img
            src="/images/png/Blue.png"
            alt="iRaters App"
            className="rounded-xl no-select shadow-xl mx-auto w-[70%] md:w-[100%] max-w-[490px]"
          />
        </div>

        <div className="text-center md:text-left gap-1 max-w-xl flex flex-col justify-center order-1 md:order-2 p-12 sm:p-0">
          <h2 className="text-white leading-tight">
            Switch to iRaters and see how easy trading is supposed to be
          </h2>
          <p className="text-white">
            Download now to turn your giftcards & crypto into cash
          </p>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start mt-8">
            <Button
              varient="fill"
              onClick={() => console.log("clicked")}
              className="w-[198px] h-[59px] gap-2 font-manrope-medium text-sm"
            >
              Download for iOS <AppleIcon className="w-5" />
            </Button>
            <Button
              varient="outline"
              onClick={() => console.log("clicked")}
              className="w-[198px] h-[59px] gap-2 font-manrope-medium text-sm"
            >
              Download for Android <GooglePlayIcon className="w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
