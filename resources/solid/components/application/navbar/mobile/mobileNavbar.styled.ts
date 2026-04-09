import Link from "@/components/link/link";
import { styled } from "solid-styled-components";

const Menu = styled("div")`
  position: fixed;
  top: 0;
  right: 0;

  width: 16.25rem;
  height: 100vh;

  display: flex;
  flex-direction: column;

  padding: 1.5rem 1rem;
  gap: 0.75rem;

  background: var(--white);
  border-left: 0.0625rem solid var(--gray-light);
  box-shadow: -0.25rem 0 1rem rgba(0, 0, 0, 0.08);
`;

const Item = styled(Link)`
  padding: 0.625rem 0.75rem;

  border-radius: 0.375rem;
  cursor: pointer;

  color: var(--gray-dark);
  font-size: 1rem;

  transition:
    background 0.15s ease,
    color 0.15s ease;

  &:hover {
    background: var(--gray-light);
  }

  &.active {
    color: var(--blue);
    font-weight: 600;
    background: var(--blue-light);
  }
`;

const StyledMobileNavbar = Object.assign(Menu, { Item });

export default StyledMobileNavbar;
