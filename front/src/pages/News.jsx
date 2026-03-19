export default function About() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home', to: '/' },
    { id: 'about', label: 'About', to: '/about' },
    { id: 'skills', label: 'Skills', to: '/skills' },
    { id: 'portfolio', label: 'Portfolio', to: '/portfolio' },
    { id: 'contact', label: 'Contact', to: '/contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link to="/" className="logo">TechFlow</Link>

        <ul className={`nav-list ${isMenuOpen ? 'mobile-open' : ''}`}>
          {navLinks.map(({ id, label, to }) => (
            <li key={id} className="nav-item">
              <Link 
                to={to}
                className={`nav-link ${activeLink === id ? 'active' : ''}`}
                onClick={() => {
                  setActiveLink(id);
                  setIsMenuOpen(false);
                }}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="actions">
          <a href="#" className="social-link">
            <ion-icon name="logo-github"></ion-icon>
          </a>
          <a href="#" className="social-link">
            <ion-icon name="logo-linkedin"></ion-icon>
          </a>
          <a href="#" className="social-link">
            <ion-icon name="logo-twitter"></ion-icon>
          </a>
        </div>
      </div>
    </header>
  );
}