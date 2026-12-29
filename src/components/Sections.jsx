import { useState } from 'react';
import { ArrowRight, Clock3 } from 'lucide-react';

export function SectionTitle({ eyebrow, title }) {
  return <div className="section-title" data-reveal>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2></div>;
}

export function Services({ services, lang, t, price, choose, booking }) {
  // Categories use the existing bilingual category field and configured service order.
  const [category, setCategory] = useState(services[0].category?.en ?? '');
  const categories = [...new Map(services.map(service => [service.category?.en ?? '', service.category])).entries()];
  const shown = services.filter(service => (service.category?.en ?? '') === category);
  return <section id="services" className="catalog-section">
    <SectionTitle title={t.serviceTitle} />
    {categories.length > 1 && <div className="service-categories" role="group" aria-label={t.services}>
      {categories.map(([id, label]) => <button key={id} type="button" aria-pressed={id === category}
        onClick={() => setCategory(id)}>{label?.[lang] ?? t.services}</button>)}
    </div>}
    <ul className="service-list" key={category}>{shown.map((service, index) => <li key={service.id} className="service-row" style={{ '--i': index }}>
      {service.image && <img src={service.image} alt="" loading="lazy" className="service-thumb" />}
      <div className="service-info"><h3>{service.name[lang]}</h3><p className="muted">{service.description[lang]}</p></div>
      <p className="service-duration"><Clock3 size={14} aria-hidden="true" /><bdi>{service.duration} {t.minutes}</bdi></p>
      <bdi className="service-price">{price(service.priceCents)}</bdi>
      {booking && <button type="button" className="service-book" aria-label={t.bookService + ' ' + service.name[lang]}
        onClick={() => choose({ serviceId: service.id })}><span>{t.bookService}</span><ArrowRight className="direction" size={17} aria-hidden="true" /></button>}
    </li>)}</ul>
  </section>;
}

export function Barbers({ barbers, lang, t, choose, booking }) {
  return <section id="barbers" className="team-section">
    <SectionTitle title={t.barberTitle} />
    <div className="profile-grid" data-count={barbers.length}>{barbers.map((barber, index) => <article className="profile" key={barber.id} data-reveal style={{ '--i': index }}>
      <img src={barber.portrait} alt={barber.name[lang]} loading="lazy" />
      <div><h3>{barber.name[lang]}</h3><p className="profile-role">{barber.role[lang]}</p>
        <p className="muted">{barber.description[lang]}</p>
        {barber.years != null && <p className="muted">{t.experience.replace('{years}', barber.years)}</p>}
        {!!barber.specialties?.length && <p className="muted">{barber.specialties.map(item => item[lang]).join(' · ')}</p>}
        {booking && <button type="button" className="text-action" onClick={() => choose({ barberId: barber.id })}>
          {t.withBarber.replace('{name}', barber.name[lang])}<ArrowRight className="direction" size={15} aria-hidden="true" />
        </button>}
      </div>
    </article>)}</div>
  </section>;
}

export function Offers({ offers, lang, t, price, choose, booking }) {
  return <section id="offers" className="offer-section">
    <SectionTitle title={t.offerTitle} />
    <div className="offer-grid" data-count={offers.length}>{offers.map((offer, index) => {
      const discount = offer.comparisonPriceCents
        ? Math.round((1 - offer.priceCents / offer.comparisonPriceCents) * 100) : 0;
      return <article className={'offer-card' + (offer.image ? ' has-image' : '')} key={offer.id} data-reveal style={{ '--i': index }}>
        {offer.image && <img src={offer.image} alt="" loading="lazy" />}
        <div className="offer-copy">
          <h3>{offer.title[lang]}</h3><p className="muted">{offer.description[lang]}</p>
          <div className="offer-price"><strong><bdi>{price(offer.priceCents)}</bdi></strong>
            {discount > 0 && <><del><bdi>{price(offer.comparisonPriceCents)}</bdi></del><span>{t.discount.replace('{percent}', discount)}</span></>}
          </div>
          {booking && <button type="button" className="text-action" aria-label={t.claim + ' ' + offer.title[lang]}
            onClick={() => choose({ offerId: offer.id, serviceId: offer.serviceId })}>{t.bookService}<ArrowRight className="direction" size={15} aria-hidden="true" /></button>}
        </div>
      </article>;
    })}</div>
  </section>;
}
