import React from "react";
import { NavLink, NavItemWrapper, DropdownMenu, DropdownItem } from "../styles";

export type NavItem = {
  label: string;
  path: string;
  isRoute?: boolean; 
  subLinks?: Array<{ label: string; path: string; isRoute?: boolean }>;
};

// Nova interface exigindo o activeState
interface NavigationLinksProps {
  onNavigate: (path: string, isRoute?: boolean) => void;
  navigationItems: NavItem[];
  activeState: string; 
}

export const NavigationLinks: React.FC<NavigationLinksProps> = ({
  onNavigate,
  navigationItems,
  activeState,
}) => {
  
  // Lógica matemática simples e à prova de falhas:
  const checkIsActive = (path: string) => activeState === path;

  const isParentActive = (item: NavItem) => {
    if (checkIsActive(item.path)) return true;
    if (item.subLinks) {
      return item.subLinks.some((sub) => checkIsActive(sub.path));
    }
    return false;
  };

  return (
    <>
      {navigationItems.map((item) => (
        <NavItemWrapper key={item.path}>
          <NavLink
            className={isParentActive(item) ? "active" : ""}
            onClick={() => onNavigate(item.path, item.isRoute)}
          >
            {item.label}
            {item.subLinks && (
              <svg style={{ marginLeft: "6px", width: "10px", height: "10px" }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            )}
          </NavLink>

          {item.subLinks && (
            <DropdownMenu>
              {item.subLinks.map((sub) => (
                <DropdownItem
                  key={sub.path}
                  className={checkIsActive(sub.path) ? "active" : ""}
                  onClick={(e) => {
                    e.stopPropagation(); 
                    onNavigate(sub.path, sub.isRoute);
                  }}
                >
                  {sub.label}
                </DropdownItem>
              ))}
            </DropdownMenu>
          )}
        </NavItemWrapper>
      ))}
    </>
  );
};