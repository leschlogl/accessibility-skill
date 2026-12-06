'use client';

import { useEffect, useRef, useState } from 'react';
import { Account, EditProfile, Preferences } from './conta';
import Icon from './icones';

const profiles = [
  { id: 'camila', name: 'Camila', age: 29, city: 'São Paulo', interests: ['Cinema', 'Trilhas'], bio: 'Entre uma sessão de cinema e uma trilha no fim de semana, sempre sobra tempo para um bom café.' },
  { id: 'diego', name: 'Diego', age: 32, city: 'São Paulo', interests: ['Música', 'Culinária'], bio: 'Gosto de montar playlists e testar receitas com amigos. Minha especialidade muda toda semana.' },
  { id: 'joana', name: 'Joana', age: 28, city: 'Recife', interests: ['Música', 'Cinema'], bio: 'Adoro descobrir artistas locais, assistir a filmes ao ar livre e conversar sobre a última cena.' },
  { id: 'rafa', name: 'Rafa', age: 34, city: 'Recife', interests: ['Trilhas', 'Leitura'], bio: 'Costumo levar um livro na mochila, até quando a ideia é só caminhar um pouco.' },
  { id: 'alex', name: 'Alex', age: 30, city: 'Belo Horizonte', interests: ['Leitura', 'Culinária'], bio: 'Divido meu tempo entre livrarias de bairro e receitas que começo a preparar sem medir nada.' },
  { id: 'marina', name: 'Marina', age: 31, city: 'Belo Horizonte', interests: ['Cinema', 'Leitura'], bio: 'Gosto de histórias que ficam na cabeça por dias e de tardes sem pressa ao ar livre.' },
];

const all = { city: '', interest: '', age: '' };
const reciprocal = new Set(['joana', 'alex']);
const initialThreads = { joana: [{ from: 'Joana', text: 'Oi! Você viu algum filme bom essa semana?' }] };
const tabs = [
  ['discover', 'Descobrir', 'grid'],
  ['chat', 'Conversas', 'chat'],
  ['account', 'Minha conta', 'user'],
];
const initialProfile = {
  name: 'Pessoa de teste', city: 'Recife', pronouns: '',
  lookingFor: 'Conhecer pessoas', interests: 'Cinema, Música',
  bio: 'Gosto de cinema de rua e de descobrir música nova.',
};
const initialSettings = { visible: true, distance: true, presence: true, previews: true };
const profileDetails = {
  camila: { distance: 2130, pronouns: 'ela/dela', goal: 'Relacionamento', online: true },
  diego: { distance: 2140, pronouns: 'ele/dele', goal: 'Conhecer pessoas', online: false },
  joana: { distance: 3, pronouns: 'ela/dela', goal: 'Conhecer pessoas', online: true },
  rafa: { distance: 8, pronouns: 'ele/dele', goal: 'Relacionamento', online: false },
  alex: { distance: 1640, pronouns: 'elu/delu', goal: 'Conversar', online: true },
  marina: { distance: 1655, pronouns: 'ela/dela', goal: 'Relacionamento', online: false },
};
const distanceFormat = new Intl.NumberFormat('pt-BR');

function readLocal(key, initial) {
  try {
    return { ...initial, ...JSON.parse(localStorage.getItem(key) || '{}') };
  } catch {
    return initial;
  }
}


function Card({ profile, onOpen, cardRefs, saved, onSave }) {
  const info = profileDetails[profile.id];
  return <article className="card">
    <button className="card-open" ref={element => { cardRefs.current[profile.id] = element; }} onClick={() => onOpen(profile)}>
      <img src={'/perfis/' + profile.id + '.jpg'} alt="" />
      <div className="card-content">
        <strong>{profile.name}, {profile.age}</strong>
        <span className="location">{profile.city}<span aria-hidden="true"> · </span>{distanceFormat.format(info.distance)} km</span>
      </div>
      {info.online && <span className="online card-online">Online agora</span>}
      <span className="card-arrow"><Icon name="arrow" /></span>
    </button>
    <button className="card-save icon-button" type="button" aria-pressed={saved}
      aria-label={'Salvar perfil de ' + profile.name} onClick={() => onSave(profile.id)}><Icon name="bookmark" /></button>
  </article>;
}

function Auth({ register, onSuccess, onSwitch }) {
  const [errors, setErrors] = useState({});
  const fields = useRef({});
  function submit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const issues = {};
    if (register && !data.name.trim()) issues.name = 'Informe seu nome de exibição.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) issues.email = 'Informe um endereço de e-mail válido.';
    if (register && data.password.length < 8) issues.password = 'Use pelo menos oito caracteres.';
    if (!register && !issues.email && (data.email !== 'demo@encontro.test' || data.password !== 'encontro123')) {
      issues.password = 'E-mail ou senha incorretos.';
    }
    if (register && !data.adult) issues.adult = 'Confirme que você tem 18 anos ou mais.';
    setErrors(issues);
    const first = Object.keys(issues)[0];
    if (first) fields.current[first]?.focus();
    else onSuccess();
  }
  function field(name, label, type, autoComplete) {
    return <label className="field">{label}
      <input ref={element => { fields.current[name] = element; }} name={name} type={type}
        autoComplete={autoComplete} aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? 'erro-' + name : undefined} />
      {errors[name] && <span className="error" id={'erro-' + name}>{errors[name]}</span>}
    </label>;
  }
  return <section className="panel auth">
    <h1 tabIndex={-1}>{register ? 'Criar conta' : 'Entrar'}</h1>
    {!register && <p className="muted">Conta de teste <strong>demo@encontro.test</strong>, senha <strong>encontro123</strong>.</p>}
    <form onSubmit={submit} noValidate>
      {register && field('name', 'Nome de exibição', 'text', 'nickname')}
      {field('email', 'E-mail', 'email', 'email')}
      {field('password', 'Senha', 'password', register ? 'new-password' : 'current-password')}
      {register && <label className="check"><input name="adult" type="checkbox" ref={element => { fields.current.adult = element; }}
        aria-invalid={Boolean(errors.adult)} aria-describedby={errors.adult ? 'erro-adult' : undefined} /> Tenho 18 anos ou mais.</label>}
      {errors.adult && <span className="error" id="erro-adult">{errors.adult}</span>}
      <button className="primary">{register ? 'Criar conta' : 'Entrar'}</button>
    </form>
    <button className="text-button" onClick={onSwitch}>{register ? 'Já tenho conta' : 'Criar conta'}</button>
  </section>;
}

function Chat({ previews, people, active, onSelect, blocked, threads, setThreads, drafts, setDrafts, onProfile }) {
  const person = people.find(item => item.id === active) || people[0];
  const [incoming, setIncoming] = useState('');
  const [scheduled, setScheduled] = useState('');
  const [failed, setFailed] = useState('');
  const [simulateFailure, setSimulateFailure] = useState(false);
  const composer = useRef(null);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const messages = person ? threads[person.id] || [] : [];
  const draft = person ? drafts[person.id] || '' : '';
  const isBlocked = person && blocked.includes(person.id);

  function send(event) {
    event.preventDefault();
    if (!draft.trim() || isBlocked) return;
    if (simulateFailure) {
      setSimulateFailure(false);
      setFailed(person.id);
      return;
    }
    setThreads(previous => ({ ...previous, [person.id]: [...(previous[person.id] || []), { from: 'Você', text: draft.trim() }] }));
    setDrafts(previous => ({ ...previous, [person.id]: '' }));
    setFailed('');
  }

  return <section className="chat-screen">
    <header className="screen-heading"><h1 tabIndex={-1}>Conversas</h1></header>
    <div className="inbox">
      <aside className="thread-list" aria-label="Suas conversas">
        <h2>Mensagens</h2>
        {people.map(item => <button key={item.id} type="button" aria-pressed={person?.id === item.id} onClick={() => onSelect(item.id)}>
          <img src={'/perfis/' + item.id + '.jpg'} alt="" />
          <span><strong>{item.name}</strong><small>{threads[item.id]?.at(-1)?.text || 'Nova conexão'}</small></span>
          {incoming === item.id && person?.id !== item.id && <span className="unread-dot" aria-label="Nova mensagem" />}
        </button>)}
      </aside>
      {person ? <div className="thread">
        <header className="thread-header"><img src={'/perfis/' + person.id + '.jpg'} alt="" />
          <div><h2>{person.name}</h2><p>{isBlocked ? 'Perfil bloqueado' : 'Conexão ativa'}</p></div>
          <button type="button" className="secondary thread-profile" onClick={() => onProfile(person)}>Ver perfil</button>
        </header>
        {incoming === person.id && <p className="chat-notice">Nova mensagem de {person.name}{previews && ' · Anotei um para te indicar depois!'}</p>}
        <ol className="messages" role="log" aria-label="Histórico de mensagens">
          {messages.map((message, index) => <li key={index} className={message.from === 'Você' ? 'mine' : ''}>
            <strong>{message.from}</strong><p>{message.text}</p>
          </li>)}
        </ol>
        {!messages.length && <p className="thread-empty">Diga oi para {person.name}.</p>}
        {isBlocked ? <p className="thread-empty">Novas mensagens estão indisponíveis.</p> :
          <form onSubmit={send} className="composer">
            {failed === person.id && <p className="error" role="alert">Não foi possível enviar. Tente novamente.</p>}
            <div className="composer-row">
              <label className="field"><span className="sr-only">Mensagem</span>
                <textarea ref={composer} value={draft} placeholder="Escreva uma mensagem…" onChange={event => {
                  const value = event.target.value;
                  setDrafts(previous => ({ ...previous, [person.id]: value }));
                }} onKeyDown={event => {
                  if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                    event.preventDefault();
                    event.currentTarget.form.requestSubmit();
                  }
                }} /></label>
              <button className="primary icon-button" aria-label="Enviar mensagem"><Icon name="arrow" /></button>
            </div>
            <details className="demo-controls">
              <summary>Simular conversa</summary>
              <div className="actions">
                <button type="button" className="secondary" disabled={Boolean(scheduled)} onClick={() => {
                  const { id, name } = person;
                  setScheduled(id);
                  composer.current.focus();
                  timer.current = setTimeout(() => {
                    setThreads(previous => ({ ...previous, [id]: [...(previous[id] || []),
                      { from: name, text: 'Anotei um para te indicar depois!' }] }));
                    setIncoming(id);
                    setScheduled('');
                  }, 1800);
                }}>Agendar resposta de teste</button>
                <button type="button" className="secondary" aria-pressed={simulateFailure}
                  onClick={() => setSimulateFailure(!simulateFailure)}>Simular falha no próximo envio</button>
              </div>
            </details>
          </form>}
      </div> : <div className="thread-empty"><p>Suas conexões aparecem aqui.</p></div>}
    </div>
  </section>;
}

export default function Page() {
  const [view, setView] = useState('discover');
  const [selected, setSelected] = useState(null);
  const [draft, setDraft] = useState(all);
  const [filters, setFilters] = useState(all);
  const [signedIn, setSignedIn] = useState(true);
  const [announcement, setAnnouncement] = useState('');
  const [sortNearby, setSortNearby] = useState(false);
  const [profile, setProfile] = useState(initialProfile);
  const [settings, setSettings] = useState(initialSettings);
  const [notice, setNotice] = useState('');
  const [category, setCategory] = useState('all');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [likes, setLikes] = useState([]);
  const [connections, setConnections] = useState(['joana']);
  const [chatWith, setChatWith] = useState('joana');
  const [blocked, setBlocked] = useState([]);
  const [match, setMatch] = useState(null);
  const [profileAction, setProfileAction] = useState('');
  const [report, setReport] = useState('');
  const [drafts, setDrafts] = useState({});
  const [threads, setThreads] = useState(initialThreads);
  const [ready, setReady] = useState(false);
  const matchDialog = useRef(null);
  useEffect(() => {
    setProfile(readLocal('encontro-profile', initialProfile));
    setSettings(readLocal('encontro-settings', initialSettings));
    const social = readLocal('encontro-social', {
      favorites: [], likes: [], connections: ['joana'], blocked: [], drafts: {}, threads: initialThreads,
    });
    setFavorites(social.favorites);
    setLikes(social.likes);
    setConnections(social.connections);
    setBlocked(social.blocked);
    setDrafts(social.drafts);
    setThreads(social.threads);
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem('encontro-social', JSON.stringify({ favorites, likes, connections, blocked, drafts, threads }));
  }, [ready, favorites, likes, connections, blocked, drafts, threads]);

  const cardRefs = useRef({});
  const returnTo = useRef(null);
  const transition = useRef(false);
  const main = useRef(null);

  const shown = profiles.filter(profile =>
    (!filters.city || filters.city === profile.city) &&
    (!filters.interest || profile.interests.includes(filters.interest)) &&
    (!filters.age || (filters.age === 'under30' ? profile.age < 30 : profile.age >= 30)) &&
    (category !== 'online' || profileDetails[profile.id].online) &&
    (category !== 'saved' || favorites.includes(profile.id)) &&
    !blocked.includes(profile.id)
  );
  if (sortNearby) shown.sort((a, b) => profileDetails[a.id].distance - profileDetails[b.id].distance);

  useEffect(() => {
    if (!transition.current) return;
    if (view === 'discover' && returnTo.current) {
      cardRefs.current[returnTo.current]?.focus();
      returnTo.current = null;
    } else {
      main.current?.querySelector('h1')?.focus();
      window.scrollTo(0, 0);
    }
    transition.current = false;
  }, [view]);

  useEffect(() => {
    if (match && !matchDialog.current?.open) matchDialog.current?.showModal();
  }, [match]);

  function toggleFavorite(id) {
    setFavorites(previous => previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id]);
  }

  function openProfile(person) {
    setSelected(person);
    setProfileAction('');
    setReport('');
    go('profile');
  }

  function openChat(id) {
    setChatWith(id);
    go('chat');
  }

  function likeProfile(person) {
    if (likes.includes(person.id) || connections.includes(person.id)) return;
    setLikes([...likes, person.id]);
    if (reciprocal.has(person.id)) {
      setConnections(current => [...current, person.id]);
      setMatch(person);
    }
  }

  function blockProfile() {
    setBlocked(current => [...current, selected.id]);
    setFavorites(current => current.filter(id => id !== selected.id));
    setLikes(current => current.filter(id => id !== selected.id));
    setProfileAction('');
    setReport('Perfil bloqueado. Você pode desbloqueá-lo em Minha conta.');
  }

  function unblockProfile(id) {
    setBlocked(current => current.filter(item => item !== id));
    setConnections(current => current.filter(item => item !== id));
  }

  function go(destination) {
    if (destination === view) return;
    transition.current = true;
    setView(destination);
  }

  function saveProfile(value) {
    localStorage.setItem('encontro-profile', JSON.stringify(value));
    setProfile(value);
    setNotice('Perfil atualizado.');
    go('account');
  }

  function saveSettings(value) {
    localStorage.setItem('encontro-settings', JSON.stringify(value));
    setSettings(value);
    setNotice('Configurações salvas.');
    go('account');
  }

  function clearFilters() {
    setDraft(all);
    setFilters(all);
    setAnnouncement('Filtros limpos.');
  }

  return <>
    <a className="skip" href="#conteudo">Ir para o conteúdo</a>
    <header className="sidebar">
      <button className="brand" onClick={() => go(signedIn ? 'discover' : 'login')}>
        <span className="brand-icon"><Icon name="heart" /></span><span>encontro<span className="brand-period">.</span></span>
      </button>
      {signedIn && <nav aria-label="Navegação principal">
        {tabs.map(([id, label, icon]) => <button key={id}
          aria-label={label}
          aria-current={view === id || (id === 'discover' && view === 'profile') || (id === 'account' && ['edit', 'settings'].includes(view)) ? 'page' : undefined}
          onClick={() => { returnTo.current = null; go(id); }}>
          <Icon name={icon} /><span>{label}</span>
        </button>)}
      </nav>}
      {signedIn && <button className="rail-account" onClick={() => go('account')}>
        <span className="initial" aria-hidden="true">{profile.name[0]}</span><span><strong>{profile.name}</strong><small>Meu perfil</small></span><Icon name="arrow" />
      </button>}
    </header>
    <main id="conteudo" tabIndex={-1} ref={main}>
      {view === 'discover' && <>
        <header className="screen-heading discovery-heading">
          <div><p className="place"><Icon name="pin" />{filters.city || 'Recife, PE'}</p><h1 tabIndex={-1}>Descobrir</h1></div>
          <button type="button" className="secondary filter-toggle" aria-expanded={filtersOpen} aria-controls="filtros"
            onClick={() => setFiltersOpen(!filtersOpen)}><Icon name="filter" />Filtros
            {Object.values(filters).filter(Boolean).length > 0 && <span className="filter-count">{Object.values(filters).filter(Boolean).length}</span>}
          </button>
        </header>
        <div className="discovery-nav">
          <div className="segments" role="group" aria-label="Exibição de perfis">
            {[['all', 'Todos'], ['online', 'Online agora'], ['saved', 'Salvos']].map(([id, label]) =>
              <button key={id} type="button" aria-pressed={category === id} onClick={() => setCategory(id)}>{label}</button>)}
          </div>
          <label className="ordering"><span className="sr-only">Ordenar perfis</span><select value={sortNearby ? 'near' : 'default'}
            onChange={event => setSortNearby(event.target.value === 'near')}>
            <option value="default">Padrão</option><option value="near">Mais próximos</option>
          </select></label>
        </div>
        <form id="filtros" className="filters" hidden={!filtersOpen} onSubmit={event => {
          event.preventDefault();
          setFilters(draft);
          setAnnouncement('');
        }}>
          <label className="field">Cidade<select value={draft.city} onChange={event => setDraft({ ...draft, city: event.target.value })}>
            <option value="">Todas</option>
            {[...new Set(profiles.map(profile => profile.city))].map(city => <option key={city}>{city}</option>)}
          </select></label>
          <label className="field">Interesse<select value={draft.interest} onChange={event => setDraft({ ...draft, interest: event.target.value })}>
            <option value="">Todos</option>
            {[...new Set(profiles.flatMap(profile => profile.interests))].sort().map(interest => <option key={interest}>{interest}</option>)}
          </select></label>
          <label className="field">Faixa etária<select value={draft.age} onChange={event => setDraft({ ...draft, age: event.target.value })}>
            <option value="">Todas</option><option value="under30">18 a 29 anos</option><option value="over30">30 anos ou mais</option>
          </select></label>
          <button className="primary">Aplicar filtros</button>
        </form>
        <div className="result-bar">
          <p className="result" role="status">{shown.length === 1 ? '1 perfil' : shown.length + ' perfis'}{announcement && ' · ' + announcement}</p>
          {Object.values(filters).some(Boolean) ? <button className="text-button" type="button" onClick={() => {
            clearFilters();
            requestAnimationFrame(() => main.current?.querySelector('.filter-toggle')?.focus());
          }}>Limpar filtros</button> : <p className="distance-note">Distâncias simuladas</p>}
        </div>
        {shown.length ? <div className="grid">
          {shown.map(person => <Card key={person.id} profile={person} cardRefs={cardRefs}
            saved={favorites.includes(person.id)} onSave={toggleFavorite} onOpen={openProfile} />)}
        </div> : <section className="empty panel"><h2>{category === 'saved' ? 'Nenhum perfil salvo' : 'Nenhum perfil encontrado'}</h2>
          <p>{category === 'saved' ? 'Salve um perfil para rever depois.' : 'Experimente outra combinação de filtros.'}</p>
        </section>}
      </>}
      {view === 'profile' && selected && <section className="detail">
        <button className="text-button back" onClick={() => { returnTo.current = blocked.includes(selected.id) ? null : selected.id; go('discover'); }}><Icon name="back" /> Voltar aos perfis</button>
        <div className="detail-layout">
          <div className="detail-photo">
            <img src={'/perfis/' + selected.id + '.jpg'} alt={'Retrato de ' + selected.name} />
            <div className="detail-caption">
              {profileDetails[selected.id].online && <span className="online">Online agora</span>}
              <h1 tabIndex={-1}>{selected.name}, {selected.age}</h1>
              <p><Icon name="pin" />{selected.city} · {distanceFormat.format(profileDetails[selected.id].distance)} km</p>
            </div>
          </div>
          <div className="profile-info">
            {blocked.includes(selected.id) ? <p className="chat-notice">Perfil bloqueado.</p> : <div className="profile-actions">
              {connections.includes(selected.id) ? <button className="primary" onClick={() => openChat(selected.id)}><Icon name="chat" /> Conversar</button> :
                <button className="primary" type="button" onClick={() => likeProfile(selected)}
                  aria-pressed={likes.includes(selected.id)}><Icon name="heart" />{likes.includes(selected.id) ? 'Curtida enviada' : 'Curtir'}</button>}
              <button className="secondary" type="button" aria-pressed={favorites.includes(selected.id)}
                onClick={() => toggleFavorite(selected.id)}><Icon name="bookmark" />{favorites.includes(selected.id) ? 'Salvo' : 'Salvar'}</button>
              <button className="secondary icon-button" type="button" aria-label="Opções do perfil"
                aria-expanded={profileAction === 'menu'} onClick={() => setProfileAction(profileAction === 'menu' ? '' : 'menu')}><Icon name="dots" /></button>
            </div>}
            {report && <p className="chat-notice" role="status">{report}</p>}
            {profileAction === 'menu' && <div className="actions safety-actions">
              <button className="secondary" onClick={() => setProfileAction('block')}>Bloquear</button>
              <button className="secondary" onClick={() => setProfileAction('report')}>Denunciar</button>
              {connections.includes(selected.id) && <button className="secondary" onClick={() => {
                setConnections(previous => previous.filter(id => id !== selected.id));
                setLikes(previous => previous.filter(id => id !== selected.id));
                setProfileAction('');
                setReport('Conexão encerrada.');
              }}>Desfazer conexão</button>}
            </div>}
            {profileAction === 'block' && <section className="safety-actions">
              <h2>Bloquear {selected.name}?</h2><p>O perfil sai da descoberta e as mensagens ficam indisponíveis.</p>
              <div className="actions"><button className="primary" onClick={blockProfile}>Confirmar bloqueio</button>
                <button className="secondary" onClick={() => setProfileAction('')}>Cancelar</button></div>
            </section>}
            {profileAction === 'report' && <form className="safety-actions" onSubmit={event => {
              event.preventDefault();
              const alsoBlock = new FormData(event.currentTarget).has('block');
              if (alsoBlock) blockProfile();
              setProfileAction('');
              setReport(alsoBlock ? 'Denúncia registrada e perfil bloqueado.' : 'Denúncia registrada na demonstração.');
            }}>
              <label className="field">Motivo<select required defaultValue=""><option value="" disabled>Selecione</option>
                <option>Perfil falso</option><option>Conteúdo impróprio</option><option>Outro motivo</option></select></label>
              <label className="check"><input type="checkbox" name="block" /> Também quero bloquear</label>
              <div className="actions"><button className="primary">Enviar denúncia</button><button type="button" className="secondary" onClick={() => setProfileAction('')}>Cancelar</button></div>
            </form>}
            <section className="profile-section"><h2>Sobre</h2><p>{selected.bio}</p></section>
            <dl className="profile-facts">
              <div><dt>Pronomes</dt><dd>{profileDetails[selected.id].pronouns}</dd></div>
              <div><dt>Procura</dt><dd>{profileDetails[selected.id].goal}</dd></div>
            </dl>
            <section className="profile-section"><h2>Interesses</h2><div className="tags">{selected.interests.map(interest => <span key={interest}>{interest}</span>)}</div></section>
          </div>
        </div>
      </section>}
      {view === 'chat' && <Chat previews={settings.previews} people={profiles.filter(person => connections.includes(person.id))}
        active={chatWith} onSelect={setChatWith} blocked={blocked} onProfile={openProfile}
        threads={threads} setThreads={setThreads} drafts={drafts} setDrafts={setDrafts} />}
      {view === 'account' && <>
        <Account profile={profile} settings={settings} notice={notice}
          onEdit={() => { setNotice(''); go('edit'); }} onSettings={() => { setNotice(''); go('settings'); }}
          onLogout={() => { setSignedIn(false); go('login'); }} />
        {blocked.length > 0 && <section className="panel blocked"><h2>Perfis bloqueados</h2>
          {profiles.filter(person => blocked.includes(person.id)).map(person => <div key={person.id}>
            <span>{person.name}</span><button className="secondary" onClick={() => unblockProfile(person.id)}>Desbloquear {person.name}</button>
          </div>)}
        </section>}
      </>}
      {view === 'edit' && <EditProfile profile={profile} onSave={saveProfile} onCancel={() => go('account')} />}
      {view === 'settings' && <Preferences settings={settings} onSave={saveSettings} onCancel={() => go('account')} />}
      {(view === 'login' || view === 'register') && <Auth key={view} register={view === 'register'}
        onSuccess={() => { setSignedIn(true); setFilters(all); setDraft(all); setAnnouncement(''); go('discover'); }}
        onSwitch={() => go(view === 'register' ? 'login' : 'register')} />}
      {match && <dialog ref={matchDialog} className="match-dialog" aria-labelledby="match-title" onClose={() => {
        setMatch(null);
        main.current?.querySelector('.profile-actions button')?.focus();
      }}>
        <img src={'/perfis/' + match.id + '.jpg'} alt="" />
        <h2 id="match-title">Vocês se curtiram</h2>
        <p>Você e {match.name} agora podem conversar.</p>
        <div className="actions">
          <button className="primary" onClick={() => { const id = match.id; setMatch(null); openChat(id); }}>Enviar mensagem</button>
          <button className="secondary" onClick={() => matchDialog.current?.close()}>Continuar descobrindo</button>
        </div>
      </dialog>}
    </main>
  </>;
}
