import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { HelmetProvider, Helmet } from "react-helmet-async"; // A Mágica do SEO dinâmico

import { PageContainer } from "./Components/PageContainer";
import { Main } from "./Components/Main";
import { Footer } from "./Components/Footer";
import SplashScreen from "./Components/Splash";
import { Redirect } from "./Pages/Redirect";
import { Form } from "./Pages/Form";
import Case from "./Pages/Case";
import BlogPost from "./Pages/BlogPost";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { NewNavbar } from "./Components/NewNavbar";

export function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({
      once: false,
      mirror: true,
    });

    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    // O HelmetProvider deve abraçar toda a aplicação
    <HelmetProvider>
      <BrowserRouter>
        <Routes>
          {/* --- HOME --- */}
          <Route
            path="/"
            element={
              <PageContainer>
                {/* O Helmet sobrescreve o index.html dinamicamente */}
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
                <Footer />
              </PageContainer>
            }
          />

          {/* --- BLOG POST (SEO Dinâmico via Parâmetro) --- */}
          <Route 
            path="/blog/:slug" 
            element={
              /* DICA SÊNIOR: Não coloque o <Helmet> aqui. 
                Coloque-o DENTRO do componente <BlogPost />, pois lá você fará
                o fetch dos dados (título, foto, resumo) da API/CMS e injetará 
                no Helmet de forma 100% dinâmica! 
              */
              <BlogPost />
            } 
          />

          {/* Fallback UX */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}