import { Icon } from './Icon';
import { whatsapp } from '../data';

export function ContactSection() {
  return (
    <section className='contact-section section-wrap' id='contact'>
      <div className='contact-image'>
        <img
          src='/images/chef/chef-1.jpeg'
          alt='Grace serving guests at an event'
          loading='lazy'
        />
        <blockquote>
          “Nothing brings people together like good food.”
          <span>Grace Ojekunle, Founder</span>
        </blockquote>
      </div>
      <div className='contact-copy'>
        <span className='eyebrow'>Get in touch</span>
        <h2>
          Let’s make it
          <br />
          <em>unforgettable.</em>
        </h2>
        <p>
          One message is all it takes. Tell us the date and what you need, and
          we'll take it from there.
        </p>
        <a
          className='button button-primary whatsapp-button'
          href={whatsapp}
          target='_blank'
          rel='noreferrer'
        >
          <i className='fa-brands fa-whatsapp' aria-hidden='true' />
          Chat on WhatsApp
        </a>
        <div className='contact-links'>
          <a href='tel:+2347035932509'>
            <span className='contact-icon'>
              <Icon name='phone' />
            </span>
            <span>
              <small>Call</small>
              <strong>+234 703 593 2509</strong>
            </span>
            <b>→</b>
          </a>
          <a href='mailto:grandeurstreats@gmail.com'>
            <span className='contact-icon'>
              <Icon name='mail' />
            </span>
            <span>
              <small>Email</small>
              <strong>grandeurstreats@gmail.com</strong>
            </span>
            <b>→</b>
          </a>
          <div>
            <span className='contact-icon'>
              <Icon name='pin' />
            </span>
            <span>
              <small>Based in</small>
              <strong>
                Ibadan, Oyo State · food in Ibadan, events &amp; beads
                nationwide
              </strong>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
