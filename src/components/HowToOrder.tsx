const steps = [
  {
    number: '1',
    title: 'Message us on WhatsApp',
    text: 'Tell us what you want, the date and time of delivery.',
  },
  {
    number: '2',
    title: 'Get your quote',
    text: 'We confirm the price and fix your order.',
  },
  {
    number: '3',
    title: 'Delivered or served',
    text: 'We deliver swiftly to your location.',
  },
];

export function HowToOrder() {
  return (
    <section className='how-section section-wrap' id='how-to-order'>
      <div className='center-heading'>
        <span className='eyebrow'>Simple ordering</span>
        <h2>How to order</h2>
      </div>
      <div className='steps-grid'>
        {steps.map((step) => (
          <article className='step-card' key={step.number}>
            <span>{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
