# 🎯 Guia de Integração - OrbitingCircles na Página Case

## 📍 Local de Integração

O componente `OrbitingCircles` foi projetado para substituir **especificamente** a imagem hero estática na página de Cases (`src/Pages/Case.tsx`), na seção `HeroImage`.

---

## ❌ Antes (Código Atual)

```tsx
// src/Pages/Case.tsx

const Case = () => {
  return (
    <CaseContainer>
      {/* Hero Section */}
      <HeroSection>
        <HeroContent>
          <HeroTitle>
            Cases que realmente fazem a diferença<span className="highlight">.</span>
          </HeroTitle>
          <HeroSubtitle>
            Reduzimos riscos e aceleramos o seu crescimento através de engenharia robusta e UX/UI de alta conversão.
          </HeroSubtitle>
        </HeroContent>

        {/* ❌ ANTES: Imagem estática placeholder */}
        <HeroImage>
          <div className="placeholder-image">Hero Image</div>
        </HeroImage>
      </HeroSection>

      {/* Resto do conteúdo... */}
    </CaseContainer>
  );
};
```

---

## ✅ Depois (Com OrbitingCircles)

```tsx
// src/Pages/Case.tsx

import OrbitingCircles from "../Components/OrbitingCircles";

const Case = () => {
  return (
    <CaseContainer>
      {/* Hero Section */}
      <HeroSection>
        <HeroContent>
          <HeroTitle>
            Cases que realmente fazem a diferença<span className="highlight">.</span>
          </HeroTitle>
          <HeroSubtitle>
            Reduzimos riscos e aceleramos o seu crescimento através de engenharia robusta e UX/UI de alta conversão.
          </HeroSubtitle>
        </HeroContent>

        {/* ✅ DEPOIS: OrbitingCircles no lugar da imagem */}
        <HeroImage>
          <OrbitingCircles 
            centralLogoSrc="/logo.svg"
            centralLogoAlt="FourCoders Logo"
          />
        </HeroImage>
      </HeroSection>

      {/* Resto do conteúdo... */}
    </CaseContainer>
  );
};

export default Case;
```

---

## 🔧 Passo a Passo de Implementação

### 1️⃣ Adicionar o Import
No topo do arquivo `src/Pages/Case.tsx`, adicione:

```tsx
import OrbitingCircles from "../Components/OrbitingCircles";
```

**Local correto:** Junto com os outros imports do arquivo.

### 2️⃣ Substituir o Placeholder
Localize exatamente esta seção:

```tsx
// REMOVA:
<HeroImage>
  <div className="placeholder-image">Hero Image</div>
</HeroImage>

// SUBSTITUA POR:
<HeroImage>
  <OrbitingCircles 
    centralLogoSrc="/logo.svg"
    centralLogoAlt="FourCoders Logo"
  />
</HeroImage>
```

### 3️⃣ Verificar Estrutura (Sem alterações necessárias)
O componente se adapta automaticamente ao layout flex do `HeroImage`:

```tsx
const HeroImage = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  
  /* ✅ Já está pronto - o OrbitingCircles se encaixa perfeitamente */
`;
```

### 4️⃣ Testar Responsividade
- **Desktop**: Abra a página normalmente
- **Tablet**: DevTools (F12) > Mode > iPad
- **Mobile**: DevTools (F12) > Mode > iPhone SE

Verificar:
- ✅ Órbitas rotacionam suavemente
- ✅ Não há scroll horizontal em mobile
- ✅ Logo central está visível
- ✅ Comportamento flex está correto

---

## 📱 Responsividade Automática

O `OrbitingCircles` implementa responsividade total:

| Tamanho | Container Height | Órbitas | Status |
|--------|-----------------|---------|--------|
| **Desktop** (>768px) | 600px | 100% - 3 anéis | ✅ Completo |
| **Tablet** (481-768px) | 450px | 75% - Reduzido | ✅ Otimizado |
| **Mobile** (<480px) | 350px | 60% - Compacto | ✅ Mobile-first |

**Sem overflow horizontal em qualquer dispositivo.**

---

## 🎨 Props Disponíveis

```tsx
<OrbitingCircles 
  // URL da imagem central (obrigatório)
  centralLogoSrc="/logo.svg"
  
  // Alt text da imagem (obrigatório)
  centralLogoAlt="FourCoders Logo"
/>
```

### Exemplo com Logo Customizado

```tsx
<OrbitingCircles 
  centralLogoSrc="/images/seu-logo-customizado.svg"
  centralLogoAlt="Seu Projeto"
/>
```

---

## 🔧 Customização (Opcional)

### A. Mudar Velocidade de Órbitas

Edite `src/Components/OrbitingCircles/index.tsx`:

```tsx
// Órbita 1: 20s (aumentar para ficar mais lenta)
gsap.to(orbit1Ref.current, {
  rotation: 360,
  duration: 25,  // ← Mude de 20 para 25 (mais lento)
  repeat: -1,
});

// Órbita 2: 25s (velocidade original)
gsap.to(orbit2Ref.current, {
  rotation: -360,
  duration: 30,  // ← Mude de 25 para 30
  repeat: -1,
});

// Órbita 3: 30s (velocidade original)
gsap.to(orbit3Ref.current, {
  rotation: 360,
  duration: 35,  // ← Mude de 30 para 35
  repeat: -1,
});
```

### B. Mudar Cores do Glow

Edite `src/Components/OrbitingCircles/styles.ts`:

```tsx
export const CenterElement = styled.div`
  box-shadow: 0 0 60px rgba(237, 20, 91, 0.2),   // ← Cor 1 (roxo/rosa)
            inset 0 0 60px rgba(0, 224, 255, 0.05);  // ← Cor 2 (ciano)
`;
```

Valores RGB para seu tema:
- Roxo primário: `rgba(237, 20, 91, 0.2)` → `#ED145B`
- Ciano secundário: `rgba(0, 224, 255, 0.05)` → `#00E0FF`

### C. Substituir Logos das Tecnologias

No mesmo arquivo, encontre `getTechLogos()`:

```tsx
const getTechLogos = (): TechLogo[] => [
  {
    id: "nextjs",
    name: "Next.js",
    icon: <div className="tech-logo nextjs">N</div>,  // ← Trocar por SVG
  },
  // ... outros logos
];
```

Substitua os divs placeholders por SVG reais no futuro.

---

## ✅ Checklist de Deploy

- [ ] Import adicionado: `import OrbitingCircles from "../Components/OrbitingCircles";`
- [ ] Placeholder `<div className="placeholder-image">` removido
- [ ] `OrbitingCircles` renderizando dentro de `<HeroImage>`
- [ ] Teste em desktop (Chrome DevTools)
- [ ] Teste em tablet (iPad resolution)
- [ ] Teste em mobile (iPhone SE resolution)
- [ ] Nenhum scroll horizontal observe em mobile
- [ ] Animações rodando a 60fps (DevTools > Performance)
- [ ] Logo central visível e centralizado
- [ ] Verifica colisão visual com HeroContent em mobile

---

## 🐛 Troubleshooting

### ❌ "OrbitingCircles is not defined"
```
Solução: Confirme que o import está correto
✅ import OrbitingCircles from "../Components/OrbitingCircles";
```

### ❌ Logo central não aparece
```
Solução: Verificar se /logo.svg existe em public/
✅ Alternativa: Use um caminho fixo ou imagem existente
   centralLogoSrc="/images/lara.avif"
```

### ❌ Layout quebrado no mobile (scroll horizontal)
```
Solução: Verifique HeroImage no styles.ts
✅ Deve ter: flex: 1; overflow: hidden;
```

### ❌ Órbitas não giram (animações travadas)
```
Solução: Verificar console (F12 > Console) por erros
✅ Confirme que GSAP está importado em index.tsx
   import gsap from "gsap";
```

### ❌ Elemento central pisca ou treme
```
Solução: Verificar will-change e performance
✅ Deve ter: will-change: box-shadow;
```

---

## 📚 Documentação Relacionada

- **README.md**: Documentação técnica completa
- **styles.ts**: Todos os styled-components
- **types.ts**: TypeScript interfaces
- **Example.tsx**: Exemplo com wrapper completo
- **index.tsx**: Implementação do componente

---

## 🚀 Próximos Passos

Após integrar o OrbitingCircles na página Case:

1. ✅ Testa em todos os dispositivos
2. ✅ Substitui os logos placeholders por SVGs reais (opcional)
3. ✅ Ajusta cores se desejar (via `styles.ts`)
4. ✅ Monitora performance com DevTools
5. ✅ Deploy para produção

---

**Última atualização**: Março 2026  
**Status**: Pronto para integração em Case.tsx