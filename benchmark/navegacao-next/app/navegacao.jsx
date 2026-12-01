'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { destinos } from './destinos';

const mobileQuery = '(max-width: 44rem)';

export default function Navegacao() {
  const path = usePathname();
  const previousPath = useRef(path);
  const menu = useRef(null);
  const services = useRef(null);
  const overlay = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [partial, setPartial] = useState(false);

  useEffect(() => {
    setPartial(new URLSearchParams(location.search).get('calibracao') === 'parcial');
    const mobile = window.matchMedia(mobileQuery);
    const collapse = () => setExpanded(false);
    mobile.addEventListener('change', collapse);
    return () => mobile.removeEventListener('change', collapse);
  }, []);

  useEffect(() => {
    if (previousPath.current === path) return;
    previousPath.current = path;
    setExpanded(false);
    document.querySelector('main h1')?.focus();
  }, [path]);

  useLayoutEffect(() => {
    if (!partial) return;
    function positionOverlay() {
      const box = services.current.getBoundingClientRect();
      overlay.current.hidden = box.height === 0;
      Object.assign(overlay.current.style, {
        left: `${box.left - 6}px`,
        top: `${box.top - 6}px`,
        width: `${box.width + 12}px`,
        height: `${box.height / 3 + 6}px`,
      });
    }
    positionOverlay();
    window.addEventListener('resize', positionOverlay);
    return () => window.removeEventListener('resize', positionOverlay);
  }, [expanded, partial, path]);

  function handleEscape(event) {
    if (event.key !== 'Escape' || !expanded || !window.matchMedia(mobileQuery).matches) return;
    event.preventDefault();
    menu.current.focus();
    setExpanded(false);
  }

  return (
    <header className="cabecalho" onKeyDown={handleEscape}>
      <div className="barra">
        <span className="marca">Portal de Vila Clara</span>
        <button id="menu" ref={menu} type="button" aria-expanded={expanded} aria-controls="navegacao"
          onClick={() => setExpanded(!expanded)}>Menu</button>
        <nav id="navegacao" aria-label="Navegação principal">
          {destinos.map((destino) => (
            <Link key={destino.path}
              href={partial ? `${destino.path}?calibracao=parcial` : destino.path}
              aria-current={destino.path === path ? 'page' : undefined}
              ref={destino.path === '/servicos' ? services : undefined}
              onNavigate={() => {
                if (destino.path !== path) return;
                setExpanded(false);
                document.querySelector('main h1')?.focus();
              }}>
              {destino.titulo}
            </Link>
          ))}
        </nav>
      </div>
      <div id="sobreposicao" ref={overlay} aria-hidden="true" hidden />
    </header>
  );
}
