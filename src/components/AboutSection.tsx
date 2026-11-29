export function AboutSection() {
  return (
    <section className='about-section section-wrap' id='about'>
      <article className='owner-card'>
        <img
          src='/images/Grandeur-image.jpeg'
          alt="Grandeur's founder, Grace Ojekunle"
        />
        <span className='small-pill'>Meet the Founder</span>
        <h2>Grace Ojekunle</h2>
        <p>
          The creative heart behind Grandeur's Treats &amp; Beads. She brings
          together good food, handmade bead pieces and thoughtful catering for
          life's special moments.
        </p>
      </article>
      <article className='owner-note'>
        <span className='quote-mark'>“</span>
        <h2>
          I built this brand to make celebrations feel personal, from
          handcrafted beads to delicious meals prepared with care.
        </h2>
        <p>
          Every order should feel warm, thoughtful and memorable. Grandeur's
          Treats &amp; Beads is for birthdays, surprise packages, family events
          and everyday moments that deserve something special.
        </p>
        <div className='note-signature'>
          <span></span>A note from the Founder
        </div>
      </article>
    </section>
  );
}
