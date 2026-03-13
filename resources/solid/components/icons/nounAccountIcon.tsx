import { Component, ComponentProps } from "solid-js";

interface NounAccountIconProps extends ComponentProps<"svg"> {}

const NounAccountIcon: Component<NounAccountIconProps> = (props) => {
  return (
    <svg {...props} viewBox="0 0 24 24">
      <g style="stroke-width:.99999;stroke-dasharray:none">
        <path
          fill="none"
          d="M0 0h24v24H0Z"
          style="display:inline;stroke-width:.99999;stroke-dasharray:none"
        />
        <path
          d="m14.685891 21.573359-2.664966 2.389213-2.6649645-2.389213H2.6868849a2.6583027 2.3832409 0 0 1-2.65830279-2.383242V2.453674c0-1.316457 1.18990689-2.38324091 2.65830279-2.38324091H21.354966c1.468396 0 2.658303 1.06678391 2.658303 2.38324091v16.736443a2.6583027 2.3832409 0 0 1-2.658303 2.383242zM4.5017261 17.989537H19.811952a9.3167183 8.3526918 0 0 0-7.655113-3.583821 9.3167183 8.3526918 0 0 0-7.6551129 3.583821zm7.5191989-5.973034a4.6636895 4.1811246 0 1 0 0-8.3622491 4.6636895 4.1811246 0 0 0 0 8.3622491z"
          style="display:inline;stroke-width:1.26165;stroke-dasharray:none"
        />
      </g>
    </svg>
  );
};

export default NounAccountIcon;
