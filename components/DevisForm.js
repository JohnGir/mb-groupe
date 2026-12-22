'use client';
import { useState } from 'react';
export default function DevisForm({ whatsapp }) {
  const [f, setF] = useState({ nom: '', type: 'Concert / festival', date: '', invites: '', msg: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const envoyer = (e) => {
    e.preventDefault();
    const m = `Bonjour MB Groupe, je souhaite un devis.\nNom : ${f.nom}\nType : ${f.type}\nDate : ${f.date}\nInvités : ${f.invites}\nDétails : ${f.msg}`;
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(m)}`, '_blank');
  };
  return (
    <form className="form" onSubmit={envoyer}>
      <input required placeholder="Votre nom" value={f.nom} onChange={set('nom')} />
      <select value={f.type} onChange={set('type')}>
        {['Concert / festival', 'Événement d’entreprise', 'Mariage / cérémonie', 'Conférence / salon', 'Autre'].map((o) => <option key={o}>{o}</option>)}
      </select>
      <div className="row"><input type="date" value={f.date} onChange={set('date')} /><input placeholder="Nombre d’invités" value={f.invites} onChange={set('invites')} /></div>
      <textarea rows={3} placeholder="Décrivez votre projet" value={f.msg} onChange={set('msg')} />
      <button className="btn" type="submit">Demander un devis sur WhatsApp</button>
    </form>
  );
}
