import { useEffect, Suspense, lazy } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { HelmetProvider, Helmet } from "react-helmet-async";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// 1. IMPORTS SÍNCRONOS (Layout, Core e UX Primária - Carregam imediatamente)
import { PageContainer } from "./Components/PageContainer";
import { NewNavbar } from "./Components/NewNavbar";
import { Footer } from "./Components/Footer";
import SplashScreen from "./Components/Splash";
import { TenthSection } from "./Components/TenthSection";

// 2. IMPORTS PREGUIÇOSOS (Code Splitting - Só baixam quando a rota é acessada)
// DICA SÊNIOR: Convertendo "Named Exports" para "Default" em tempo de execução para evitar quebra no React.lazy.
const Main = lazy(() => import("./Components/Main").then(module => ({ default: module.Main })));
const Form = lazy(() => import("./Pages/Form").then(module => ({ default: module.Form })));
const Redirect = lazy(() => import("./Pages/Redirect").then(module => ({ default: module.Redirect })));
const Talents = lazy(() => import("./Pages/Talents").then(module => ({ default: module.Talents })));
// --> NOVO: Importando a página de Serviços <--
const Services = lazy(() => import("./Pages/Services").then(module => ({ default: module.Services }))); 
const Newsletter = lazy(() => import("./Pages/Newsletter").then(module => ({ default: module.Newsletter })));

// Estes já eram "Default Exports" originais no seu código, a sintaxe fica mais simples:
const Case = lazy(() => import("./Pages/Case"));
const BlogPost = lazy(() => import("./Pages/BlogPost"));

export function App() {
  // O "Fake Loader" (setTimeout e useState) foi ELIMINADO. 
  // A performance agora é controlada de forma real pela rede do usuário.

  useEffect(() => {
    AOS.init({
      once: false,
      mirror: true,
    });
  }, []);

  return (
    <HelmetProvider>
      <BrowserRouter>
        {/* O Suspense "abraça" todas as rotas. Se uma página precisar ser baixada, 
            ele injeta o SplashScreen automaticamente até o download terminar. */}
        <Suspense fallback={<SplashScreen />}>
          <Routes>
            {/* --- HOME --- */}
            <Route
              path="/"
              element={
                <PageContainer>
                  <Helmet>
                    <title>FourCoders Studio | Produtos Digitais de Alta Performance</title>
                    <meta name="description" content="Transformamos desafios complexos em ecossistemas digitais escaláveis. Unimos engenharia de software robusta, IA e UX/UI de conversão." />
                    <link rel="canonical" href="https://fourcoders.com/" />
                  </Helmet>
                  <NewNavbar />
                  <Main />
                  <Footer />
                </PageContainer>
              }
            />

            <Route path="/redirect" element={<Redirect />} />

            {/* --- FORMULÁRIO --- */}
            <Route
              path="/form"
              element={
                <PageContainer>
                  <Helmet>
                    <title>Inicie Seu Projeto | FourCoders Studio</title>
                    <meta name="description" content="Eleve o seu nível digital. Conte-nos sobre a sua demanda e retornaremos com uma solução estratégica de tecnologia e design." />
                    <link rel="canonical" href="https://fourcoders.com/form" />
                  </Helmet>
                  <Form />
                </PageContainer>
              }
            />

            {/* --- SERVIÇOS (NOVA ROTA COM SEO DE ELITE) --- */}
            <Route
              path="/servicos"
              element={
                <PageContainer>
                  <Helmet>
                    {/* Título Forte: Focado nas palavras-chave principais do negócio */}
                    <title>Serviços Premium de Tecnologia | FourCoders Studio</title>
                    {/* Descrição Persuasiva: Explica o "o que" e o "como" com foco em conversão e SEO */}
                    <meta name="description" content="Nossas expertises: Engenharia de Software Sob Medida, Integração de IA (LLMs), UX/UI Design de Conversão e Consultoria CTO as a Service para produtos digitais escaláveis." />
                    {/* Palavras-chave estratégicas (opcional, pois o Google não usa mais metakeywords para ranking, mas ajuda em buscadores menores) */}
                    <meta name="keywords" content="desenvolvimento de software, inteligência artificial, LLM, UX design, UI design, aplicativos web, CTO as a service, consultoria de tecnologia" />
                    {/* Canonical URL: Evita problemas de conteúdo duplicado aos olhos do Google */}
                    <link rel="canonical" href="https://fourcoders.com/servicos" />
                    
                    {/* Open Graph (Facebook/LinkedIn) */}
                    <meta property="og:title" content="Serviços de Elite | FourCoders Studio" />
                    <meta property="og:description" content="Explore nossas soluções de ponta a ponta: Engenharia Web, Inteligência Artificial e Design Premium focado em ROI." />
                    <meta property="og:url" content="https://fourcoders.com/servicos" />
                    <meta property="og:type" content="website" />
                  </Helmet>
                  <NewNavbar />
                  <Services /> {/* Renderiza o novo componente aqui */}
                  <TenthSection/>
                  <Footer />
                </PageContainer>
              }
            />

            <Route path="/case" element={<Navigate to="/cases" replace />} />

            {/* --- CASES DE SUCESSO --- */}
            <Route
              path="/cases"
              element={
                <PageContainer>
                  <Helmet>
                    <title>Cases de Sucesso | FourCoders Studio</title>
                    <meta name="description" content="Explore nosso portfólio. De Landing Pages a sistemas impulsionados por IA, veja como aceleramos empresas através de tecnologia de ponta." />
                    <link rel="canonical" href="https://fourcoders.com/cases" />
                  </Helmet>
                  <NewNavbar />
                  <Case />
                  <TenthSection/>
                  <Footer />
                </PageContainer>
              }
            />

            {/* --- BANCO DE TALENTOS --- */}
            <Route
              path="/talentos"
              element={
                <PageContainer>
                  <Helmet>
                    <title>Banco de Talentos | FourCoders Studio</title>
                    <meta name="description" content="Junte-se ao nosso ecossistema de inovação. Buscamos desenvolvedores e designers de alto nível para construir produtos digitais de impacto." />
                    <link rel="canonical" href="https://fourcoders.com/talentos" />
                  </Helmet>
                  <NewNavbar />
                  <Talents />
                  <TenthSection/>
                  <Footer />
                </PageContainer>
              }
            />
<Route
              path="/newsletter"
              element={
                <PageContainer>
                  <Helmet>
                    {/* Título focado em CTA (Call to Action) */}
                    <title>Assine nossa Newsletter | FourCoders Studio</title>
                    {/* Descrição focada em gatilhos de exclusividade e autoridade */}
                    <meta name="description" content="Receba insights exclusivos sobre Engenharia de Software, UX/UI Design e Inteligência Artificial. Eleve o nível do seu produto digital com a FourCoders." />
                    <link rel="canonical" href="https://fourcoders.com/newsletter" />
                    
                    {/* Open Graph para quando compartilharem o link no LinkedIn/WhatsApp */}
                    <meta property="og:title" content="Newsletter Exclusiva | FourCoders Studio" />
                    <meta property="og:description" content="Insights de alto nível sobre tecnologia, design e IA diretamente na sua caixa de entrada." />
                    <meta property="og:url" content="https://fourcoders.com/newsletter" />
                    <meta property="og:type" content="website" />
                  </Helmet>
                  <NewNavbar />
                  <Newsletter />
                  <TenthSection/>
                  <Footer />
                </PageContainer>
              }
            />
            {/* --- BLOG POST --- */}
            <Route path="/blog/:slug" element={<BlogPost />} />

            {/* Fallback UX */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </HelmetProvider>
  );
}