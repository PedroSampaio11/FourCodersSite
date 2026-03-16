import { useState, useEffect } from "react"; // IMPORTANTE: Faltava importar os hooks
import AOS from "aos"; // IMPORTANTE: Faltava importar o AOS
import "aos/dist/aos.css";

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
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <PageContainer>
              <NewNavbar />
              <Main />
              <Footer />
            </PageContainer>
          }
        />

        <Route path="/redirect" element={<Redirect />} />

        <Route
          path="/form"
          element={
            <PageContainer>
              <Form />
            </PageContainer>
          }
        />

        <Route path="/case" element={<Navigate to="/cases" replace />} />

        {/* CORREÇÃO: Rota alterada para o plural para bater com o navegador */}
        <Route
          path="/cases"
          element={
            <PageContainer>
              <NewNavbar />
              <Case />
              <Footer />
            </PageContainer>
          }
        />

        <Route path="/blog/:slug" element={<BlogPost />} />

        {/* BÔNUS UX: Rota coringa. Se digitar URL errada, volta pra Home em vez da tela branca */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
