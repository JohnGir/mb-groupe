import Reveal from '../components/Reveal';
import Slideshow from '../components/Slideshow';
import Countdown from '../components/Countdown';
import DevisForm from '../components/DevisForm';
import { site } from '../data/site';

export default function Home() {
  return (
    <main>
      <header className="nav">
        <a href="#top" className="logo">MB<i>.</i>GROUPE</a>
        <nav><a href="#services">Services</a><a href="#galerie">Galerie</a><a href="#devis" className="pill">Devis</a></nav>
      </header>

      <section id="top" className="hero">
        <div className="beam b1" /><div className="beam b2" /><div className="beam b3" />
        <div className="hero-in">
          <p className="kicker">Événementiel · {site.ville}</p>
          <h1>{site.nom}</h1>
          <p className="slogan">{site.slogan}</p>
          <a className="btn" href="#devis">Organisons votre événement</a>
          <div className="next"><p>{site.prochain.titre}</p><Countdown date={site.prochain.date} /></div>
        </div>
      </section>

      <section className="stats">
        {site.chiffres.map(([n, l], i) => <Reveal key={l} delay={i * 120}><div><b>{n}</b><span>{l}</span></div></Reveal>)}
      </section>

      <section id="services" className="sec">
        <Reveal><h2>Ce que nous faisons</h2></Reveal>
        <div className="grid">
          {site.services.map((s, i) => (
            <Reveal key={s.t} delay={i * 100}><article className="svc"><span>0{i + 1}</span><h3>{s.t}</h3><p>{s.d}</p></article></Reveal>
          ))}
        </div>
      </section>

      <section id="galerie" className="sec">
        <Reveal><h2>Nos moments forts</h2></Reveal>
        <div className="gal">
          {site.galerie.map((g, i) => {
            const cat = typeof g === 'string' ? { titre: '', images: [g] } : g;
            return (
              <Slideshow key={cat.titre || g} className={`ph p${i}`} images={cat.images} interval={3000 + i * 500}
                fallback={`linear-gradient(135deg, hsl(${270 + i * 25},60%,35%), #12081f)`}
                shade="linear-gradient(to top, rgba(10,6,18,.8), rgba(10,6,18,0) 55%)">
                {cat.titre ? <span className="cap">{cat.titre}</span> : null}
              </Slideshow>
            );
          })}
        </div>
      </section>

      <section id="devis" className="sec devis">
        <Reveal><h2>Parlons de votre projet</h2></Reveal>
        <Reveal delay={120}><DevisForm whatsapp={site.whatsapp} /></Reveal>
        <p className="mail">Ou écrivez-nous : {site.email}</p>
      </section>
      <footer>© {new Date().getFullYear()} {site.nom} · Tous droits réservés</footer>
    </main>
  );
}
