# OrbitingCircles Component

Um componente React de alta performance que renderiza logos de tecnologias em órbitas dinâmicas, com animações fluidas e responsividade total.

## 📋 Estrutura do Componente

```
OrbitingCircles/
├── index.tsx                 # Componente principal
├── styles.ts                 # Styled Components (animações, responsividade)
├── types.ts                  # Tipos TypeScript
├── INTEGRATION_GUIDE.md       # Guia de integração
└── README.md                 # Este arquivo
```

## 🎯 Características

| Aspecto | Detalhe |
|---------|---------|
| **Órbitas** | 3 anéis concêntricos com velocidades diferentes |
| **Animações** | Rotação contínua alternada (horário/anti-horário) |
| **Logos** | 9 tecnologias distribuídas nas órbitas |
| **Responsividade** | Mobile-first, adapta-se a 3 breakpoints |
| **Performance** | GSAP otimizado, will-change, lazy kill tweens |
| **Visuais** | Glow pulsante, backdrop blur, efeitos hover |
| **Acessibilidade** | Titles nos satélites, alt text na imagem central |

## 🚀 Uso Rápido

```tsx
import OrbitingCircles from "@/Components/OrbitingCircles";

function HeroSection() {
  return (
    <div>
      <h1>Tecnologias que usamos</h1>
      <OrbitingCircles 
        centralLogoSrc="/logo.svg"
        centralLogoAlt="Logo da Empresa"
      />
    </div>
  );
}
```

## ⚙️ Props

```typescript
interface OrbitingCirclesProps {
  centralLogoSrc?: string;      // URL da imagem central (padrão: "/logo.svg")
  centralLogoAlt?: string;      // Alt text da imagem (padrão: "FourCoders Logo")
}
```

## 📐 Tamanhos Responsivos

| Breakpoint | Container Height | Orbit Sizes | Satellite Size |
|-----------|------------------|------------|-----------------|
| Desktop (>768px) | 600px | 320px, 220px, 120px | 50px |
| Tablet (481-768px) | 450px | 240px, 165px, 90px | 40px |
| Mobile (<480px) | 350px | 192px, 132px, 72px | 32px |

## 🎨 Customização

### Cores e Glows
Edite `styles.ts`:
```ts
export const CenterElement = styled.div`
  box-shadow: 0 0 60px rgba(237, 20, 91, 0.2), // Primary color glow
            inset 0 0 60px rgba(0, 224, 255, 0.05); // Accent glow
`;
```

### Velocidades de Animação
Edite `index.tsx`:
```tsx
// Órbita 1: 20 segundos (horário)
gsap.to(orbit1Ref.current, {
  rotation: 360,
  duration: 20, // ← Aumentar para rotação mais lenta
  repeat: -1,
});
```

### Logos de Tecnologias
Substitua em `getTechLogos()`:
```tsx
{
  id: "nextjs",
  name: "Next.js",
  icon: <NextJsLogoSvg />, // Trocar por SVG real
}
```

## 🔧 Integração na Seção Hero

**Opção 1: Substituir Carrousel Existente**
```tsx
// Em FirstSection/index.tsx
import OrbitingCircles from "../OrbitingCircles";

// Substituir:
// <Carrousel />
// Por:
<OrbitingCircles centralLogoSrc="/logo.svg" />
```

**Opção 2: Nova Seção Dedicada**
Crie `src/Components/OrbitHeroSection/` com o componente acima.

## 🎬 Animações Explicadas

### 1. Rotação das Órbitas
- **Órbita 1** (maior): 360° em 20s no sentido horário
- **Órbita 2** (média): 360° em 25s no sentido anti-horário (-360°)
- **Órbita 3** (menor): 360° em 30s no sentido horário

### 2. Satélites
Posicionados em círculo usando `transform` calculado dinamicamente:
```ts
transform: translate(
  calc(-50% + var(--orbit-x, 0px)),
  calc(-50% + var(--orbit-y, 0px))
)
```

### 3. Glow Pulsante
Animação CSS `glowPulse` com duração de 4 segundos.

## 📱 Responsividade Mobile

O componente detecta automaticamente o tamanho da tela e:
- Reduz altura do container
- Redimensiona órbitas (60-75% do tamanho desktop)
- Reduz tamanho dos satélites
- Ajusta blur e sombras
- **Não gera scroll horizontal** (overflow: hidden no container pai)

## ✅ Performance

- **GSAP Kills**: Limpeza automática ao desmontar
- **Will-change**: Otimiza a pintura do navegador
- **Backdrop-filter**: GPU-accelerated no Chrome/Safari
- **Event Handler**: Sem listeners contínuos, apenas animações GSAP

## 🌙 Modo Escuro / Tema

As cores principais usam `theme` do seu styled-components:
```tsx
box-shadow: 0 0 60px rgba(237, 20, 91, 0.2) // Cor primária
```

Para adaptar cores, edite `styles.ts` e use variáveis do seu theme:
```tsx
${({ theme }) => theme.colors.purple500}
```

## 🔗 Dependências

- `react` (18.3.1+)
- `styled-components` (6.1.14+)
- `gsap` (3.13.0+)

## 🎓 Exemplo Completo

```tsx
import React from "react";
import styled from "styled-components";
import OrbitingCircles from "../OrbitingCircles";

export const TechStackSection = () => {
  return (
    <TechWrapper id="techstack" data-aos="fade-up">
      <TechTitle>Tech Stack Robusto</TechTitle>
      <TechSubtitle>
        Soluções escaláveis com tecnologias modernas
      </TechSubtitle>
      <OrbitingCircles 
        centralLogoSrc="/logo.svg"
        centralLogoAlt="FourCoders"
      />
      <TechDescription>
        Confiado por empresas de todas as dimensões
      </TechDescription>
    </TechWrapper>
  );
};

const TechWrapper = styled.section`
  width: 100%;
  padding: 6rem 2rem;
  background: #000022;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3rem;
`;

const TechTitle = styled.h2`
  font-family: 'Onest', sans-serif;
  font-size: 3rem;
  color: white;
`;

const TechSubtitle = styled.p`
  font-size: 1.6rem;
  color: #a2a5aa;
`;

const TechDescription = styled.p`
  font-size: 1.4rem;
  color: #a2a5aa;
  margin-top: 2rem;
`;
```

## 🐛 Troubleshooting

### Órbitas não giram
- Verificar se GSAP está importado
- Verificar console para erros de ref
- Garantir que `return () => gsap.killTweensOf()` está limpo

### Corte de órbitas em mobile
- Ajustar altura do `OrbitContainer` (está em 350px)
- Usar `overflow: hidden` no container pai

### Efeito de glow fraco
- Aumentar valores de `rgba` em `box-shadow`
- Aumentar `filter: blur()` no `OrbitBackground`

### Logos desfocados
- Substituir placeholders por SVGs reais
- Usar `image-rendering: -webkit-optimize-contrast` (já está aplicado)

---

**Última atualização**: Março 2026  
**Autor**: FourCoders Engineering Team  
**Licença**: Proprietary
