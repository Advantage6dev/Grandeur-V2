import { whatsapp } from '../data';

const services = [
  {
    number: '01',
    title: 'Event Catering',
    description:
      'Food for your guests, from small chops and grills to full meals, served at indoor and outdoor events.',
    bullets: [
      'Small chops, grills and food trays',
      'Meals planned around your guest count',
      'Indoor and outdoor events, anywhere in Nigeria',
    ],
    action: 'Book catering services',
    text: 'Hi Grandeur, I would like to book event catering.',
  },
  {
    number: '02',
    title: 'Private Chef',
    description:
      'A personal Chef for your home or a small gathering. Meals cooked fresh for you and your guests.',
    bullets: [
      'Intimate dinners and family occasions',
      'Menu agreed with you in advance',
      'Cooked and served at your venue, anywhere in Nigeria',
    ],
    action: 'Book a Chef',
    text: 'Hi Grandeur, I would like to book a chef.',
  },
  {
    number: '03',
    title: 'Custom Bead Sets',
    description:
      'Beads styled for your occasion, for the celebrant, the family or the whole aso-ebi group.',
    bullets: [
      'Owambe coral and statement neckpieces',
      'Delivered to your location',
      'Matching sets in your colours',
      'Bead bags and accessories',
    ],
    action: 'Request a set',
    text: 'Hi Grandeur, I would like to request a custom bead set.',
  },
];

export function ServicesSection() {
  return (
    <section className='services-section' id='services'>
      <div className='section-wrap'>
        <div className='center-heading services-heading'>
          <span className='eyebrow'>Book us</span>
          <h2>Services</h2>
          <p>
            For Birthdays, Weddings, Owambes, Family gatherings and Office
            <br className='desktop-break' /> events, Indoor or Outdoor, anywhere
            in Nigeria.
          </p>
        </div>
        <div className='services-grid'>
          {services.map((service, index) => (
            <article
              className={`service-card service-card-${index + 1}`}
              key={service.number}
            >
              <span className='service-number'>{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>
                {service.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <a
                className='button button-primary'
                href={`${whatsapp}?text=${encodeURIComponent(service.text)}`}
                target='_blank'
                rel='noreferrer'
              >
                {service.action}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
