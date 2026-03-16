import { useRef } from "react";
import styled from "styled-components";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import { BlogCard } from "../BlogCard";
import { posts } from "../../data/blogPosts";
import { useGlobalTranslation } from "../../hooks/useGlobalTranslation";

const BlogSectionContainer = styled.section`
  width: 100%;
  padding: 4rem 2rem;
  background: #000022;
  position: relative;
  overflow: hidden;
  margin: 4rem 0 7rem 0;

  /* Padrão de grade sutil */
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: linear-gradient(
        rgba(255, 255, 255, 0.01) 1px,
        transparent 1px
      ),
      linear-gradient(90deg, rgba(255, 255, 255, 0.01) 1px, transparent 1px);
    background-size: 60px 60px;
    opacity: 0.4;
    z-index: 0;
  }

  /* Gradiente sutil de fundo */
  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(
        ellipse at top left,
        rgba(237, 20, 92, 0.03) 0%,
        transparent 50%
      ),
      radial-gradient(
        ellipse at bottom right,
        rgba(122, 112, 207, 0.02) 0%,
        transparent 50%
      );
    z-index: 0;
  }

  @media (max-width: 768px) {
    padding: 6rem 1rem;
  }
`;

const ContentWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`;

const HeaderContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4rem;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.5rem;
    margin-bottom: 2rem;
  }
`;

const Title = styled.h2`
  font-size: 3rem;
  font-weight: 800;
  color: #fff9f6;
  margin: 0;
  line-height: 1.1;
  max-width: 600px;
  background: linear-gradient(
    135deg,
    #fff9f6 0%,
    rgba(255, 255, 255, 0.8) 100%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }

  @media (max-width: 480px) {
    font-size: 2rem;
  }
`;

const NavigationContainer = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;

  @media (max-width: 768px) {
    align-self: flex-end;
    gap: 0.75rem;
  }
`;

const NavButton = styled.button`
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #fff9f6;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  font-size: 20px;
  font-weight: bold;
  backdrop-filter: blur(10px);
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      135deg,
      rgba(237, 20, 92, 0.2) 0%,
      rgba(237, 20, 92, 0.1) 100%
    );
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &:hover {
    background: rgba(237, 20, 92, 0.15);
    border-color: rgba(237, 20, 92, 0.4);
    transform: scale(1.05);
    box-shadow: 0 8px 25px rgba(237, 20, 92, 0.2);

    &::before {
      opacity: 1;
    }
  }

  &:active {
    transform: scale(0.95);
  }

  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
    transform: none;

    &:hover {
      background: rgba(255, 255, 255, 0.08);
      border-color: rgba(255, 255, 255, 0.15);
      box-shadow: none;
    }
  }

  @media (max-width: 768px) {
    width: 48px;
    height: 48px;
    font-size: 18px;
  }
`;

const SwiperContainer = styled.div`
  margin-bottom: 4rem;
  height: 550px;

  .swiper {
    padding: 1rem 0;
    overflow: visible;
    height: 100%;
  }

  .swiper-slide {
    display: flex;
    justify-content: center;
    align-items: stretch;
    width: 100%;
    height: 100%;
    flex-shrink: 0;
  }

  .swiper-wrapper {
    display: flex;
    align-items: stretch;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }

  @media (max-width: 768px) {
    height: 530px;

    .swiper-slide {
      width: 100% !important;
      height: 100%;
      justify-content: center;
    }
  }
`;

const ViewMoreButton = styled.button`
  background: linear-gradient(135deg, #ed145b 0%, #fa4f4f 100%);
  color: #ffffff;
  border: none;
  padding: 1.25rem 2.5rem;
  border-radius: 50px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: block;
  margin: 0 auto;
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(237, 20, 92, 0.3);
  display: none;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.2),
      transparent
    );
    transition: left 0.5s ease;
  }

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 30px rgba(237, 20, 92, 0.4);
    background: linear-gradient(135deg, #fa4f4f 0%, #ed145b 100%);

    &::before {
      left: 100%;
    }
  }

  &:active {
    transform: translateY(-1px);
  }

  @media (max-width: 768px) {
    padding: 1rem 2rem;
    font-size: 15px;
    display: none;
  }
`;

export const BlogSection: React.FC = () => {
  const { t } = useGlobalTranslation();
  const swiperRef = useRef<SwiperType | null>(null);

  const handlePrev = () => {
    swiperRef.current?.slidePrev();
  };

  const handleNext = () => {
    swiperRef.current?.slideNext();
  };

  const handleViewMore = () => {
    window.open("https://www.instagram.com/fourcoders_/", "_blank");
  };

  return (
    <BlogSectionContainer>
      <ContentWrapper>
        <HeaderContainer>
          <Title>{String(t("blog.title"))}</Title>

          <NavigationContainer>
            <NavButton onClick={handlePrev}>‹</NavButton>
            <NavButton onClick={handleNext}>›</NavButton>
          </NavigationContainer>
        </HeaderContainer>

        <SwiperContainer>
          <Swiper
            modules={[Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            centeredSlides={false}
            loop={true}
            loopAdditionalSlides={2}
            grabCursor={true}
            resistance={true}
            resistanceRatio={0.85}
            speed={600}
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 10,
                loopAdditionalSlides: 1,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 10,
                loopAdditionalSlides: 3,
              },
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
          >
            {posts.map((post) => (
              <SwiperSlide key={post.id}>
                <BlogCard
                  imagePlaceholder={post.imagePlaceholder}
                  tags={post.tags}
                  title={post.title || ""}
                  description={post.description || ""}
                  link={post.link || "#"}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </SwiperContainer>

        <ViewMoreButton onClick={handleViewMore}>
          {String(t("blog.viewMore"))}
        </ViewMoreButton>
      </ContentWrapper>
    </BlogSectionContainer>
  );
};
