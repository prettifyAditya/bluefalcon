import Header from "@/components/frontendcomponents/organisms/Header.jsx";
import Footer from "@/components/frontendcomponents/organisms/Footer.jsx";

export default function MainTemplate({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
