import React from "react";
import { NavLink } from "../styles";
import { NavigationLinksProps } from "../types";

export const NavigationLinks: React.FC<NavigationLinksProps> = ({
  onNavigate,
}) => {
  const navigationItems = [
    { label: "Sobre", sectionId: "about" },
    { label: "Serviços", sectionId: "services" },
    { label: "Processo", sectionId: "process" },
    { label: "Cases", sectionId: "cases" },
  ];

  return (
    <>
      {navigationItems.map((item) => (
        <NavLink
          key={item.sectionId}
          onClick={() => onNavigate(item.sectionId)}
        >
          {item.label}
        </NavLink>
      ))}
    </>
  );
};
