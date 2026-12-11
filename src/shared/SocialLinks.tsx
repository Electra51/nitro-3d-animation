import Image from "next/image";

const socials = [
  {
    label: "Facebook",
    href: "#facebook",
    src: "/images/icons/facebook.svg",
    width: 24,
    height: 24,
  },
  {
    label: "Instagram",
    href: "#instagram",
    src: "/images/icons/instagram.svg",
    width: 18,
    height: 18,
  },
  {
    label: "X",
    href: "#x",
    src: "/images/icons/x.svg",
    width: 18.25,
    height: 19.5,
  },
  {
    label: "LinkedIn",
    href: "#linkedin",
    src: "/images/icons/linkedin.svg",
    width: 24,
    height: 24,
  },
];

const SocialLinks = ({ className = "" }: { className?: string }) => {
  return (
    <ul className={`flex items-center gap-8 ${className}`}>
      {socials.map((social) => (
        <li key={social.label}>
          <a
            href={social.href}
            aria-label={social.label}
            className="flex size-10.5 items-center justify-center rounded-full border border-brand transition-colors duration-200 hover:bg-brand/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <Image
              src={social.src}
              alt=""
              width={social.width}
              height={social.height}
              unoptimized
              className="block"
            />
          </a>
        </li>
      ))}
    </ul>
  );
};

export default SocialLinks;
