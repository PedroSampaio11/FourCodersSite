import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { PageContainer } from "./Components/PageContainer";
import { Main } from "./Components/Main";
import { Footer } from "./Components/Footer";
import SplashScreen from "./Components/Splash";
import { Redirect } from "./Pages/Redirect";
import { Form } from "./Pages/Form";
import { BrowserRouter, Routes, Route } from "react-router-dom";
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
      </Routes>
    </BrowserRouter>
  );
}
