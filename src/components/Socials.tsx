import { useState } from 'react';
import twitchLogo from '../assets/twitch-128.webp';
import '../styles/Socials.css';
import avicePFP from '../assets/avicepfp-200.webp';
import avicePFPHighResolution from '../assets/avicepfp-299.webp';
import macanPic from '../assets/macan-400.webp';
import tg from '../assets/tg-128.webp';
import uTube from '../assets/uTube-128.webp';
import vk from '../assets/vk-128.webp';

type Social = {
  name: string;
  icon: string;
  href: string;
};

const socials: Social[] = [
  {
    name: 'Twitch',
    icon: twitchLogo,
    href: 'https://www.twitch.tv/avice',
  },
  {
    name: 'YouTube',
    icon: uTube,
    href: 'https://www.youtube.com/@avice444',
  },
  {
    name: 'Telegram',
    icon: tg,
    href: 'https://t.me/aviciixd',
  },
  {
    name: 'VK',
    icon: vk,
    href: 'https://vk.ru/avicexdd',
  },
];

function Socials() {
  const [showMacan, setShowMacan] = useState(false);

  return (
    <section className="socials" id="socials" aria-labelledby="socials-title">
      <div className="socials-content">
        <h2 id="socials-title">Соцсети Артема</h2>
        <button
          className={`avice-pfp${showMacan ? ' is-macan-visible' : ''}`}
          type="button"
          aria-label={showMacan ? 'Показать аватар Avice' : 'Показать Macan'}
          aria-pressed={showMacan}
          title="Нажми, чтобы показать Macan"
          onClick={() => setShowMacan((visible) => !visible)}
        >
          <img
            src={avicePFP}
            srcSet={`${avicePFP} 200w, ${avicePFPHighResolution} 299w`}
            sizes="200px"
            alt=""
            width="200"
            height="200"
            loading="lazy"
            decoding="async"
          />
          <img
            src={macanPic}
            alt=""
            className="macan"
            loading="lazy"
            decoding="async"
          />
        </button>

        <div className="socials-grid">
          {socials.map((social) => (
            <a
              className="social-link"
              href={social.href}
              key={social.name}
              target="_blank"
              rel="noreferrer"
              aria-label={social.name}
              title={social.name}
            >
              <img src={social.icon} alt="" loading="lazy" decoding="async" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Socials;
