import { whatsapp } from '../data';

export function HeroSection() {
  return (
    <section className='hero section-wrap' id='top'>
      <div className='hero-copy'>
        <span className='location-pill'>
          Based in Ibadan · Serving all of Nigeria
        </span>
        <h1>
          Treats, beads &amp;
          <br className='desktop-break' /> catering for every
          <br className='desktop-break' /> celebration.
        </h1>
        <p>
          Freshly made cakes, small chops, food packs and soups, delivered
          across Ibadan. Handmade beads and event catering, anywhere in Nigeria.
        </p>
        <div className='hero-actions'>
          <a
            className='button button-primary'
            href={`${whatsapp}?text=Hi%20Grandeur%2C%20I%27d%20like%20to%20order%20treats.`}
            target='_blank'
            rel='noreferrer'
          >
            Order treats
          </a>
          <a className='button button-outline' href='#services'>
            Book an event
          </a>
        </div>
        <p className='hero-quote'>
          “Nothing brings people together like good food.”
        </p>
      </div>
      <div className='hero-media'>
        <video
          autoPlay
          muted
          loop
          playsInline
          aria-label="Grandeur's event catering"
        >
          <source
            src='/images/Event-catering/event-video.mp4'
            type='video/mp4'
          />
        </video>
        <div className='video-caption'>
          <span>Made fresh to order</span>
          <span>Treats &amp; Beads</span>
        </div>
      </div>
    </section>
  );
}
