import { useEffect } from "react";

const BlogPost = () => {
  useEffect(() => {
    // Redirect immediately to Instagram for fast loading and SEO
    window.location.href = "https://www.instagram.com/fourcoders_/";
  }, []);

  return null; // No content, just redirect
};

export default BlogPost;
