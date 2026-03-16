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
  height: 550px;
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  position: relative;
  flex-shrink: 0;
  margin: 0 auto;

  @media (max-width: 768px) {
    height: 530px;
    max-width: 100%;
  }

  @media (max-width: 480px) {
    height: 500px;
  }

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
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
    transform: translateY(-8px) scale(1.02);
    border-color: rgba(237, 20, 92, 0.77);
    box-shadow:
      0 20px 40px rgba(0, 0, 0, 0.3),
      0 0 0 1px rgba(237, 20, 92, 0.1),
      inset 0 1px 0 rgba(255, 255, 255, 0.1);

    &::before {
      opacity: 1;
    }
  }
`;

const ImageContainer = styled.div<{ imageUrl: string }>`
  width: 100%;
  height: 300px;
  background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
  background-image: url(${(props) => props.imageUrl});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
  overflow: hidden;
  z-index: 1;
  flex-shrink: 0;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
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

  @media (max-width: 768px) {
    height: 280px;
  }

  @media (max-width: 480px) {
    height: 250px;
  }
`;

const ContentContainer = styled.div`
  padding: 1.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  position: relative;
  z-index: 1;
  justify-content: space-between;

  @media (max-width: 768px) {
    padding: 1.25rem;
    gap: 0.875rem;
    flex: 0.8;
  }

  @media (max-width: 480px) {
    padding: 1rem;
    gap: 0.75rem;
    flex: 0.7;
  }
`;

const TagsContainer = styled.div`
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 0.5rem;
  }

  @media (max-width: 480px) {
    gap: 0.375rem;
  }
`;

const Tag = styled.span`
  background: linear-gradient(
    135deg,
    rgba(237, 20, 92, 0.15) 0%,
    rgba(237, 20, 92, 0.08) 100%
  );
  color: #ed145b;
  padding: 0.5rem 1rem;
  border-radius: 25px;
  font-size: 13px;
  font-weight: 600;
  border: 1px solid rgba(237, 20, 92, 0.25);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;

  &:hover {
    background: linear-gradient(
      135deg,
      rgba(237, 20, 92, 0.25) 0%,
      rgba(237, 20, 92, 0.15) 100%
    );
    transform: translateY(-1px);
  }

  @media (max-width: 768px) {
    padding: 0.375rem 0.75rem;
    font-size: 12px;
  }

  @media (max-width: 480px) {
    padding: 0.25rem 0.5rem;
    font-size: 11px;
  }
`;

const Title = styled.h3`
  color: #ffffff;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.3;
  margin: 0;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;

  @media (max-width: 768px) {
    font-size: 16px;
    line-height: 1.2;
  }

  @media (max-width: 480px) {
    font-size: 14px;
    line-height: 1.2;
  }
`;

const Description = styled.p`
  color: rgba(255, 255, 255, 0.85);
  font-size: 14px;
  line-height: 1.5;
  margin: 0;
  flex: 1;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  font-weight: 400;

  @media (max-width: 768px) {
    font-size: 13px;
    line-height: 1.4;
    -webkit-line-clamp: 2;
    flex: 0.6;
  }

  @media (max-width: 480px) {
    font-size: 12px;
    line-height: 1.3;
    -webkit-line-clamp: 2;
    flex: 0.5;
  }
`;

const ReadMore = styled.div`
  color: #ed145b;
  font-size: 15px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-top: auto;
  transition: all 0.3s ease;

  &::after {
    content: "→";
    transition: transform 0.3s ease;
    font-size: 18px;
  }

  ${CardContainer}:hover & {
    color: #fa4f4f;

    &::after {
      transform: translateX(6px);
    }
  }

  @media (max-width: 768px) {
    font-size: 14px;
    gap: 0.5rem;

    &::after {
      font-size: 16px;
    }
  }

  @media (max-width: 480px) {
    font-size: 13px;
    gap: 0.375rem;

    &::after {
      font-size: 14px;
    }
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
