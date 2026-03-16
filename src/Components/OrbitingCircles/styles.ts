import styled from "styled-components";

export const OrbitContainer = styled.div`
  width: 100%;
  height: 550px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  z-index: 2; /* garantir visibilidade sobre conteúdos adjacentes */

  /* reduzimos ainda mais nos tamanhos menores para caber na janela sem scroll */
  @media (max-width: 768px) { height: 450px; }
  @media (max-width: 480px) { height: 300px;  }
`;

export const OrbitBackground = styled.div`
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at center, rgba(255, 255, 255, 0.03) 0%, transparent 70%);
  pointer-events: none;
  z-index: 0;
`;

export const OrbitRing = styled.div`
  position: absolute;
  width: var(--orbit-size);
  height: var(--orbit-size);
  border: 1px dashed rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
  
  /* REMOVIDAS AS MEDIA QUERIES DAQUI */
`;

export const OrbitSatellite = styled.div`
  position: absolute;
  /* Largura padrão, podemos deixar fixa pois a órbita diminui e eles ficam proporcionais, ou usar media query só pra width/height */
  width: 45px;
  height: 45px;
  top: 50%;
  left: 50%;
  transform: translate(
    calc(-50% + var(--orbit-x, 0px)),
    calc(-50% + var(--orbit-y, 0px))
  );

  /* Mantemos apenas a redução do tamanho do ÍCONE nas media queries, não do transform! */
  @media (max-width: 768px) {
    width: 38px;
    height: 38px;
  }
  @media (max-width: 480px) {
    width: 32px;
    height: 32px;
  }
`;

export const SatelliteContent = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  padding: 10px;
  backdrop-filter: blur(5px);
  transition: transform 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.12);
    border-color: rgba(255, 255, 255, 0.3);
    transform: scale(1.1);
  }

  svg {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;

export const CenterElement = styled.div`
  position: absolute;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  
  /* Efeito de brilho central sutil */
  &::after {
    content: '';
    position: absolute;
    width: 150px;
    height: 150px;
    background: radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%);
    z-index: -1;
  }
`;