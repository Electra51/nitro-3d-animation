import SocialLinks from "@/shared/SocialLinks";
import Image from "next/image";

const Hero = () => {
  return (
    <section
      id="home"
      className="hero-bg relative min-h-svh w-full overflow-hidden text-white"
    >
      <div className="relative mx-auto flex flex-col lg:block min-h-svh w-full max-w-[1920px]">
        <div className="relative flex flex-1 flex-col justify-center items-center gap-2 px-6 pt-28 pb-10 sm:px-10 lg:absolute lg:inset-0 lg:block lg:px-0 lg:pt-0 lg:pb-0">
          <h1 className="hero-word pointer-events-none relative z-0 w-full shrink-0 text-center leading-none whitespace-nowrap select-none lg:absolute xl:top-[3.68vw] lg:left-1/2 lg:w-full lg:-translate-x-1/2 lg:leading-[1.6]">
            Nitro
          </h1>

          <div className="nitro-can-stage z-10 w-full max-h-[339.86px] max-w-4xl  lg:absolute top-[23.96%] lg:top-[23.96%] xl:top-[32.96%] lg:left-1/2 lg:w-[46.67%] lg:max-w-none lg:-translate-x-1/2">
            <Image
              src="/images/Can (2).svg"
              alt="Nitro energy drink can"
              width={1788}
              height={708}
              priority
              unoptimized
              className=""
            />
          </div>
        </div>

        <div className="relative z-20 w-full px-6 pb-12 sm:px-10 lg:absolute lg:bottom-[5.1%] lg:left-0 lg:px-22 lg:pb-0">
          <div className="mx-auto grid w-full max-w-[1744px] items-center gap-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
            <p className="order-2 mx-auto max-w-126 text-center text-[15px] leading-normal uppercase lg:order-1 lg:mx-0 lg:text-left">
              Worem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero et velit interdum, ac.
            </p>

            <div className="order-1 flex items-center justify-center gap-8.25 lg:order-2">
              <a
                href="#shop"
                className="bg-white px-6 py-2.5 text-[16px] leading-normal font-medium whitespace-nowrap text-black transition-colors duration-200 hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-11.25"
              >
                Buy Now
              </a>
              <a
                href="#about"
                className="border border-white px-6 py-2.5 text-[16px] leading-normal font-medium whitespace-nowrap text-white transition-colors duration-200 hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-11.25"
              >
                More info
              </a>
            </div>

            <SocialLinks className="order-3 justify-center lg:justify-end" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
