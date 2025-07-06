import Button from "../../../utils/Buttons";
import { AppleIcon, GooglePlayIcon } from "../../icons";

const Hero = () => {
  return (
    <section className="flex flex-col items-center gap-md">
      <div className="section-container flex flex-col gap-md">
        {/* Text Area */}
        <div className="flex flex-col items-center gap-sm">
          <h1 className="font-medium text-gray-900 mb-4 text-center max-w-[800px] w-full">
            Instantly Convert Your{" "}
            <span className="text-primary">Gift Cards</span> &{" "}
            <span className="text-primary">Crypto</span> to Cash
          </h1>
          <p className="text-lg md:text-xl text-center max-w-[550px] w-full">
            Trade crypto, pay your bills, and stay in control all from one
            beautiful dashboard.
          </p>
        </div>
        {/* Buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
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
        <div className="w-full flex justify-center">
          <img src="/images/png/hero.png" alt="gero image of mobile app" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
