import { useEffect, useState } from "react";
import { ChatButtonContainer } from "./styles";
import { useNavigate } from "react-router-dom";
export const ChatButton: React.FC = () => {
  const navigate = useNavigate()
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const footer = document.getElementById("footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(!entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0.1,
      }
    );
    observer.observe(footer);
    return () => {
      observer.disconnect();
    };
  }, []);

  if (!isVisible) return null;

  return (
    <ChatButtonContainer onClick={() => navigate("/redirect")}>
      <img src="/icons/whatsapp-pink.svg" alt="Chat" />
    </ChatButtonContainer>
  );
};
