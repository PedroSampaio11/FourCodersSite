import React from "react";
import styled from "styled-components";
import { InputProps } from "./types";

export const InputField: React.FC<InputProps> = ({ type, placeholder, id, name, required }) => {
  return <FormInput type={type} placeholder={placeholder} id={id} name={name} required={required}/>;
};

const FormInput = styled.input`
  all: unset;
  border: 1px solid ${(props) => props.theme.colors.gray600};
  padding: 2.2rem 3rem;
  border-radius: 12px;
  width: 500px;
  height: 4rem;

  font-size: 1.6rem;
  font-weight: 700;
  color: ${(props) => props.theme.colors.gray600};
  transition: all 0.1s ease-in-out;

  &::placeholder {
    font-size: 1.6rem;
    color: ${(props) => props.theme.colors.gray600};
  }

  &:focus {
    outline: none;
    box-shadow:
      0 0 11px 1px rgba(237, 20, 92, 0.44),
      /* Sombra rosa */ 0 0 11px 1px rgba(249, 92, 92, 0.44);
    font-size: 1.8rem;
    border: 2px solid ${(props) => props.theme.colors.purple500};
    color: ${(props) => props.theme.colors.purple500};
    &::placeholder {
      color: ${(props) => props.theme.colors.purple500};
    }
  }

  @media (max-width: 932px) {
    width: 100%;
  }
`;
