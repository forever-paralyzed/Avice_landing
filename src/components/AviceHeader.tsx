import '../styles/AviceHeader.css';
import tier30Small from '../assets/30-64.webp';
import tier30Large from '../assets/30-128.webp';

const navigation = [
  { label: 'О avice', href: '#about' },
  { label: 'Герои', href: '#heroes' },
  { label: 'Клипы', href: '#clips' },
  { label: 'Соцсети', href: '#socials' },
];

function Header() {
  return (
    <header className="header">
      <a className="logo" href="#" aria-label="avice — на главную">
        <span>avice</span>
        <img
          src={tier30Small}
          srcSet={`${tier30Small} 64w, ${tier30Large} 128w`}
          sizes="(max-width: 800px) 26px, 34px"
          alt=""
          width="34"
          height="34"
          decoding="async"
        />
      </a>
      <nav className="header-nav" aria-label="Основная навигация">
        {navigation.map(({ label, href }) => (
          <a href={href} key={href}>
            <span className="header-label">{label}</span>
            {[1, 2, 3, 4].map((wave) => (
              <span
                className={`header-wave header-wave--${wave}`}
                key={wave}
                aria-hidden="true"
              />
            ))}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default Header;
