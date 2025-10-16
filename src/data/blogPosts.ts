export interface BlogPost {
  id: number;
  imagePlaceholder: string;
  tags: string[];
  description: string;
  link: string;
}

export const posts: BlogPost[] = [
  {
    id: 1,
    imagePlaceholder: "/blogimages/about.png",
    tags: ["Propósito", "Cultura"],
    description:
      "Descubra a nossa história e a missão que nos move. Entenda por que existimos para impulsionar negócios através da tecnologia e da inovação.",
    link: "/blog/inteligencia-artificial-desenvolvimento",
  },
  {
    id: 2,
    imagePlaceholder: "/blogimages/como.png",
    tags: ["Design", "Evolução"],
    description:
      "Aqui seu design e performance acompanham o mercado, explorando tendências que moldam o futuro das interfaces digitais e aplicam-se em seus projetos.",
    link: "/blog/tendencias-design-2024",
  },
  {
    id: 3,
    imagePlaceholder: "/blogimages/fazemos.png",
    tags: ["Desenvolvimento", "React"],
    description:
      "Aprenda as melhores práticas para construir aplicações React escaláveis e performáticas que seus usuários vão adorar.",
    link: "/blog/react-melhores-praticas",
  },
  {
    id: 4,
    imagePlaceholder: "/blogimages/disc.png",
    tags: ["Informação", "Metodologia"],
    description:
      "Não comece a construir seu produto antes de fazer isso! A fase de Discovery é onde entendemos o problema real e quem é o público certo.",
    link: "/blog/ideia-produto-digital",
  },
  {
    id: 5,
    imagePlaceholder: "/blogimages/impuls.png",
    tags: ["Crescimento", "Transformação Digital"],
    description:
      "Apoiamos startups, PMEs e grandes empresas a inovar e conquistar o futuro através de soluções tecnológicas pensadas para o crescimento.",
    link: "/blog/otimizacao-apps-mobile",
  },
  {
    id: 6,
    imagePlaceholder: "/blogimages/mvp.png",
    tags: ["Validação", "Informação"],
    description:
      "Antes de investir alto, valide sua ideia no mercado. Um MVP bem construído evita prejuízos e mostra o caminho certo para o sucesso, garantindo que seu projeto comece com o pé direito.",
    link: "/blog/arquitetura-microservicos",
  },
  {
    id: 7,
    imagePlaceholder: "/blogimages/news1.png",
    tags: ["NEWS", "Discovery"],
    description:
      "O discovery é um estudo profundo de inovação e tecnologia. É o que a Four Coders faz antes de qualquer linha de código: entender, testar e validar. Isso economiza recursos, acelera o resultado e garante decisões mais inteligentes na hora de investir.",
    link: "/blog/seguranca-desenvolvimento",
  },
  {
    id: 8,
    imagePlaceholder: "/blogimages/news2.png",
    tags: ["NEWS", "MVP"],
    description:
      "Muitas startups quebram por um motivo simples: a falta de validação. Cerca de 42% dos fracassos estão ligados a erros de mercado — ou seja, ninguém realmente precisa do produto.",
    link: "/blog/migracao-cloud",
  },

];
