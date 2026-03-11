/**
 * Componente de Órbitas Dinâmicas (Orbiting Circles)
 * 
 * Características:
 * - 3 órbitas concêntricas com velocidades diferentes
 * - Animações em sentidos alternados (horário/anti-horário)
 * - 9 logos de tecnologias distribuídos nas órbitas
 * - Responsivo para mobile, tablet e desktop
 * - Efeitos visuais com backdrop blur e glow
 * - Performance otimizada com GSAP
 * 
 * Uso:
 * import OrbitingCircles from '@/Components/OrbitingCircles'
 * 
 * <OrbitingCircles 
 *   centralLogoSrc="/logo.svg"
 *   centralLogoAlt="Logo do Projeto"
 * />
 */

export interface TechLogoDefinition {
  /** ID único da tecnologia */
  id: string;
  /** Nome exibido no tooltip */
  name: string;
  /** Elemento JSX do logo (SVG ou placeholder) */
  icon: React.ReactNode;
}

export interface OrbitingCirclesProps {
  /** URL da imagem central (logo do projeto) */
  centralLogoSrc?: string;
  /** Alt text para a imagem central */
  centralLogoAlt?: string;
  /** Callback opcional ao clicar em um logo */
  onLogoClick?: (logoId: string) => void;
  /** Velocidade de animação em segundos (padrão: 20, 25, 30) */
  animationSpeed?: {
    orbit1?: number;
    orbit2?: number;
    orbit3?: number;
  };
}

export interface OrbitConfig {
  /** Raio da órbita em pixels */
  radius: number;
  /** Duração da rotação em segundos */
  duration: number;
  /** Direção da rotação (1 = horário, -1 = anti-horário) */
  direction: 1 | -1;
  /** Quantidade de satélites nesta órbita */
  satelliteCount: number;
}
