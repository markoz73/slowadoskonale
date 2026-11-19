const Footer = () => (
  <footer className="footer" data-testid="site-footer">
    <div className="footer-line" />
    <div>
      © <span suppressHydrationWarning>{new Date().getFullYear()}</span> <span className="gold">Słowa Doskonale</span> · Agnieszka Kozak · Wszystkie prawa zastrzeżone
    </div>
  </footer>
);

export default Footer;
