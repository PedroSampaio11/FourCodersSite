import React from "react";
import { NavLink } from "../styles";
import { NavigationLinksProps } from "../types";
import { useGlobalTranslation } from "../../../hooks/useGlobalTranslation";

export const NavigationLinks: React.FC<NavigationLinksProps> = ({
  onNavigate,
}) => {
  const { t } = useGlobalTranslation();

  const navigationItems = [
    { key: "about", sectionId: "about" },
    { key: "services", sectionId: "services" },
    { key: "process", sectionId: "process" },
    { key: "cases", sectionId: "cases" },
  ];

  return (
    <>
      {navigationItems.map((item) => (
        <NavLink key={item.key} onClick={() => onNavigate(item.sectionId)}>
          {String(t(`navbar.${item.key}`))}
        </NavLink>
      ))}
    </>
  );
};
