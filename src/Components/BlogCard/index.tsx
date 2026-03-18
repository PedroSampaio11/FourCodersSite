import React from "react";
import styled from "styled-components";

interface BlogCardProps {
  imagePlaceholder: string;
  tags: string[];
  title: string;
  description: string;
  link: string;
}

const CardContainer = styled.div`
  background: rgba(255, 255, 255, 0.03);
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  
  
  /* CTO Fix: Flex container flexível, sem alturas engessadas */
  display: flex;
  flex-direction: column;
  position: relative;
  
  /* Desktop: Largura e altura mínima agradáveis */
  width: 100%;
  max-width: 400px;
  min-height: 550px; 
  margin: 0 auto;

  /* Efeito de Gradiente Fantasma no Fundo */
  &::before {
    content: "";
    position: absolute;
    inset: 0; /* Substitui top/left/right/bottom 0 */
    background: linear-gradient(
      135deg,
      rgba(237, 20, 92, 0.02) 0%,
      rgba(122, 112, 207, 0.02) 50%,
      rgba(0, 128, 255, 0.02) 100%
    );
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: 0;
  }

  &:hover {
    transform: translateY(-6px); /* Elevação levemente mais sutil */
    border-color: rgba(237, 20, 92, 0.5); /* Borda um pouco mais suave no hover */
    box-shadow:
      0 20px 40px rgba(0, 0, 0, 0.2),
      0 0 0 1px rgba(237, 20, 92, 0.1),
      inset 0 1px 0 rgba(255, 255, 255, 0.05);

    &::before {
      opacity: 1;
    }
  }

  /* MOBILE RESPONSIVITY FIX */
  @media (max-width: 768px) {
    max-width: 100%;
    /* Garante 1rem (16px) de margem de segurança de cada lado */
    width: calc(100% - 2rem); 
    min-height: auto; /* Deixa o conteúdo ditar o tamanho no celular */
  }

  @media (max-width: 480px) {
    /* Em telas muito pequenas, margem um pouco menor pra aproveitar espaço */
    width: calc(100% - 1.5rem); 
   
  }
`;

const ImageContainer = styled.div<{ imageUrl: string }>`
  width: 100%;
  /* CTO Fix: Usa aspect-ratio para manter a proporção perfeita em qualquer tela */
  aspect-ratio: 4 / 3; 
  max-height: 280px; /* Mas não deixa ficar gigante no desktop */
  
  background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
  background-image: url(${(props) => props.imageUrl});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
  z-index: 1;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(
        circle at 30% 20%,
        rgba(237, 20, 92, 0.15) 0%,
        transparent 50%
      ),
      radial-gradient(
        circle at 70% 80%,
        rgba(122, 112, 207, 0.1) 0%,
        transparent 50%
      );
    opacity: 0.44;
  }
`;

const ContentContainer = styled.div`
  padding: 1.5rem;
  flex: 1; /* Ocupa o restante do espaço do card */
  display: flex;
  flex-direction: column;
  gap: 1rem;
  position: relative;
  z-index: 1;

  @media (max-width: 768px) {
    padding: 1.33rem;
    gap: 0.875rem;
  }

  @media (max-width: 480px) {
    padding: 1.1rem;
    gap: 0.75rem;
  }
`;

const TagsContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

const Tag = styled.span`
  background: linear-gradient(
    135deg,
    rgba(237, 20, 92, 0.1) 0%,
    rgba(237, 20, 92, 0.05) 100%
  );
  color: #ed145b;
  padding: 0.4rem 0.8rem;
  border-radius: 100px; /* Pílula perfeita */
  font-size: 1.11rem; /* Rem em vez de px para acessibilidade */
  font-weight: 600;
  border: 1px solid rgba(237, 20, 92, 0.2);
  backdrop-filter: blur(10px);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(237, 20, 92, 0.15);
  }

  @media (max-width: 480px) {
    padding: 0.3rem 0.6rem;
    font-size: 1rem;
  }
`;

const Title = styled.h3`
  color: ${(props) => props.theme.colors?.gray100 || "#FFF"}; /* Fallback de segurança pro branco */
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.3;
  margin: 0;
  
  /* Reticências se passar de 2 linhas */
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const Description = styled.p`
  color: #A8A8C0;
  font-size: 1.6rem;
  line-height: 1.33;
  margin: 0 0 1rem 0;
  font-weight: 400;
  
  /* Reticências se passar de 3 linhas */
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;

  @media (max-width: 768px) {
    font-size: 1.2rem;
    -webkit-line-clamp: 2; /* No mobile cortamos mais cedo pra economizar espaço */
  }
`;

const ReadMore = styled.div`
  color: #ed145b;
  font-size: 1.33rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: auto; /* Empurra o botão pro final do card sempre */
  transition: all 0.3s ease;

  &::after {
    content: "→";
    transition: transform 0.3s ease;
    font-size: 1.1rem;
  }

  ${CardContainer}:hover & {
    color: #ed145b;
    &::after {
      transform: translateX(4px);
    }
  }

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

export const BlogCard: React.FC<BlogCardProps> = ({
  imagePlaceholder,
  tags,
  title,
  description,
  link,
}) => {
  const handleClick = () => {
    window.open(link, "_blank");
  };

  return (
    <CardContainer onClick={handleClick}>
      <ImageContainer imageUrl={imagePlaceholder} />

      <ContentContainer>
        <TagsContainer>
          {tags.map((tag, index) => (
            <Tag key={index}>{tag}</Tag>
          ))}
        </TagsContainer>

        <Title>{title}</Title>
        <Description>{description}</Description>

        <ReadMore>Ler mais</ReadMore>
      </ContentContainer>
    </CardContainer>
  );
};