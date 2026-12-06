'use client';

import { useState } from 'react';

const profileFields = [
  ['name', 'Nome de exibição'],
  ['city', 'Cidade'],
  ['pronouns', 'Pronomes (opcional)'],
  ['lookingFor', 'O que procuro'],
  ['interests', 'Interesses separados por vírgula'],
];

export function EditProfile({ profile, onSave, onCancel }) {
  const [draft, setDraft] = useState(profile);
  const [error, setError] = useState('');
  function update(key, value) {
    setDraft({ ...draft, [key]: value });
    if (key === 'name' && value.trim()) setError('');
  }
  return <section className="panel account-panel">
    <h1 tabIndex={-1}>Editar perfil</h1>
    <p className="muted">Escolha o que as outras pessoas veriam no seu perfil.</p>
    <form noValidate onSubmit={event => {
      event.preventDefault();
      if (!draft.name.trim()) {
        setError('Informe seu nome de exibição.');
        event.currentTarget.elements.namedItem('name').focus();
        return;
      }
      onSave(Object.fromEntries(Object.entries(draft).map(([key, value]) => [key, value.trim()])));
    }}>
      {profileFields.map(([key, label]) => <label className="field" key={key}>{label}
        <input name={key} value={draft[key]} onChange={event => update(key, event.target.value)}
          maxLength={key === 'interests' ? 100 : 60} required={key === 'name'}
          aria-invalid={key === 'name' && Boolean(error)}
          aria-describedby={key === 'name' && error ? 'profile-name-error' : undefined} />
      </label>)}
      {error && <p className="error" id="profile-name-error" role="alert">{error}</p>}
      <label className="field">Sobre mim
        <textarea value={draft.bio} maxLength={300} onChange={event => update('bio', event.target.value)} />
        <span className="muted">{draft.bio.length} de 300 caracteres</span>
      </label>
      <div className="actions">
        <button className="primary">Salvar perfil</button>
        <button type="button" className="secondary" onClick={onCancel}>Cancelar</button>
      </div>
    </form>
  </section>;
}

export function Preferences({ settings, onSave, onCancel }) {
  const [draft, setDraft] = useState(settings);
  const dirty = Object.keys(settings).some(key => settings[key] !== draft[key]);
  const options = [
    ['visible', 'Mostrar meu perfil na descoberta', 'Ao ocultar, o perfil deixa de aparecer para outras pessoas.'],
    ['distance', 'Mostrar distância aproximada', 'Exibe a distância estimada no perfil de demonstração.'],
    ['presence', 'Mostrar quando estou online', 'Exibe o indicador de atividade no perfil.'],
    ['previews', 'Mostrar prévia de mensagens', 'Inclui o texto da mensagem na notificação simulada.'],
  ];
  return <section className="panel account-panel">
    <h1 tabIndex={-1}>Privacidade e notificações</h1>
    <form onSubmit={event => { event.preventDefault(); onSave(draft); }}>
      {options.map(([id, title, description]) => <div className="preference" key={id}>
        <label className="check"><input type="checkbox" checked={draft[id]}
          aria-describedby={'descricao-' + id}
          onChange={event => setDraft({ ...draft, [id]: event.target.checked })} />{title}</label>
        <p id={'descricao-' + id} className="muted">{description}</p>
      </div>)}
      <div className="actions">
        <button className="primary" disabled={!dirty}>Salvar configurações</button>
        <button type="button" className="secondary" onClick={onCancel}>Cancelar</button>
      </div>
    </form>
  </section>;
}

export function Account({ profile, settings, notice, onEdit, onSettings, onLogout }) {
  return <section className="panel account-panel">
    <h1 tabIndex={-1}>Minha conta</h1>
    <p role="status">{notice}</p>
    <section className="account-summary" aria-label="Prévia do seu perfil">
      <span className="initial" aria-hidden="true">{profile.name[0]}</span>
      <div>
        <h2>{profile.name}</h2>
        {(profile.city || profile.pronouns) && <p className="muted">{[profile.city, profile.pronouns].filter(Boolean).join(' · ')}</p>}
        <p>{settings.visible ? 'Perfil visível na descoberta' : 'Perfil oculto na descoberta'}</p>
        {settings.visible && (settings.distance || settings.presence) &&
          <p className="muted">{[settings.distance && 'Distância aproximada: 4 km', settings.presence && 'Online agora'].filter(Boolean).join(' · ')}</p>}
      </div>
    </section>
    {profile.lookingFor && <p><strong>Procuro:</strong> {profile.lookingFor}</p>}
    {profile.bio && <p>{profile.bio}</p>}
    {profile.interests && <p className="muted">{profile.interests}</p>}
    <div className="actions account-actions">
      <button className="primary" onClick={onEdit}>Editar perfil</button>
      <button className="secondary" onClick={onSettings}>Privacidade e notificações</button>
      <button className="text-button" onClick={onLogout}>Sair da conta</button>
    </div>
  </section>;
}
