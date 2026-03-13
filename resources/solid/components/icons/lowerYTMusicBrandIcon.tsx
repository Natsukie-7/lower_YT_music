import { Component, type ComponentProps } from "solid-js";

interface LowerYTMusicBrandIconProps extends ComponentProps<"svg"> {}

const LowerYTMusicBrandIcon: Component<LowerYTMusicBrandIconProps> = (props) => {
  return (
    <svg {...props} viewBox="0 0 24 24">
      <path
        fill="var(--red-dark)"
        d="M18.7 8.97989 4.14 17.7099c-.09-.33-.14-.68-.14-1.04V7.32989c0-3.08 3.33-5 6-3.46l4.04 2.33 4.05 2.34c.22.13.43.27.61.44Z"
      />
      <path
        fill="var(--red)"
        d="m18.0907 15.4598-4.05 2.34-4.04 2.33c-1.91 1.1-4.16.44-5.28-1.17l.42-.25 14.44-8.66c1 1.8.51 4.26-1.49 5.41Z"
        opacity=".4"
      />
    </svg>
  );
};

export default LowerYTMusicBrandIcon;
