import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type ButtonVariant = "accent" | "light" | "outline";

const BASE = [
  "inline-flex cursor-pointer items-center justify-center whitespace-nowrap",
  "[font-family:var(--body)] text-[max(16px,calc(13*var(--u)))] font-medium leading-[1.5]",
  "[transition:background-color_0.25s,color_0.25s,border-color_0.25s,transform_0.25s_cubic-bezier(0.22,0.8,0.24,1),box-shadow_0.25s]",
  "hover:[transform:translateY(-2px)] motion-reduce:[transition:none]",
].join(" ");

const PADDING =
  "px-[max(22px,calc(45*var(--u)))] py-[max(8px,calc(10*var(--u)))]";

const VARIANTS: Record<ButtonVariant, string> = {
  accent: `bg-accent text-black! ${PADDING} hover:shadow-[0_8px_28px_rgba(224,230,0,0.35)]`,
  light: `bg-white text-black! ${PADDING} hover:bg-accent`,
  outline:
    "border border-white px-[max(22px,calc(45*var(--u)))] " +
    "py-[calc(max(8px,calc(10*var(--u)))-1px)] text-white! " +
    "hover:border-accent hover:text-accent!",
};

function buttonClasses(variant: ButtonVariant, className?: string) {
  return [BASE, VARIANTS[variant], className].filter(Boolean).join(" ");
}

type SharedProps = {
  variant?: ButtonVariant;
  className?: string;
  children?: ReactNode;
};

type ButtonLinkProps = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof SharedProps> & {
    href: string;
  };

type ButtonNativeProps = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedProps> & {
    href?: undefined;
  };

export type ButtonProps = ButtonLinkProps | ButtonNativeProps;

export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { href, variant = "accent", className, children, ...rest } = props;

    return (
      <a href={href} className={buttonClasses(variant, className)} {...rest}>
        {children}
      </a>
    );
  }

  const {
    variant = "accent",
    className,
    children,
    type = "button",
    ...rest
  } = props;

  return (
    <button type={type} className={buttonClasses(variant, className)} {...rest}>
      {children}
    </button>
  );
}
