import { useRef } from "react";
import styled from "styled-components";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import { BlogCard } from "../BlogCard";
import { posts } from "../../data/blogPosts";

const BlogSectionContainer = styled.section`
  width: 100%;
  padding: 6rem 2rem 2rem 2rem;
  background: transparent;
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    padding:  4rem 1rem !important;
    margin: 0;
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

/* ===== DESIGN SYSTEM FOURCODERS ===== */
const Title = styled.h2`
  font-size: 3.5rem; 
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.04em;
  color: ${(props) => props.theme.colors.gray100 || "#ffffff"};
  margin: 0;
  font-family: 'Onest', sans-serif;

  @media (min-width: 768px) { font-size: 4.5rem; }
  @media (min-width: 1024px) { font-size: 5.5rem; }

  /* O PONTO ROSA */
  .pink-dot {
    color: #ed145b;
  }
`;

const NavigationContainer = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;

  @media (max-width: 768px) {
    /* A arquitetura perfeita e sem margem para erro: */
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%; /* Ocupa toda a base do ContentWrapper */
    justify-content: center; /* O Flexbox cuida da centralização milimétrica */
    gap: 1.5rem;
    z-index: 10;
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
    width: 55px;
    height: 55px;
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
    margin-bottom: 0; /* Zerado para não somar com o padding do wrapper e empurrar os botões pra longe */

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
    <BlogSectionContainer id="blog">
      <ContentWrapper>
        <HeaderContainer>
          {/* APLICANDO O DESIGN SYSTEM NO TÍTULO COM O PONTO ROSA */}
          <Title data-aos="fade-right" data-aos-duration="700">
            Insights do Studio<span className="pink-dot">.</span>
          </Title>

          <NavigationContainer data-aos="fade-in" data-aos-duration="700">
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

        <ViewMoreButton onClick={handleViewMore}>Ver mais</ViewMoreButton>
      </ContentWrapper>
    </BlogSectionContainer>
  );
};