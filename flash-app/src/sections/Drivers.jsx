import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import DriverDemoVideo from '../components/DriverDemoVideo';
import './PartnerSection.css';

export default function Drivers() {
  return (
    <section id="drivers" className="partner partner--reverse">
      <div className="container partner__grid">
        <Reveal delay={160} className="partner__visual">
          <DriverDemoVideo />
        </Reveal>

        <Reveal className="partner__copy">
          <span className="section-eyebrow">For Drivers</span>
          <h2 className="section-heading">Move fashion.<br />Make it happen.</h2>
          <p className="section-lede">
            Deliver on your own schedule. Accept nearby pickups, see your
            route, and track what you&rsquo;ve earned as you go.
          </p>
          <div className="partner__cta">
            <Link className="btn btn--primary" to="/drivers">Drive With FLASH</Link>
            <Link className="btn btn--ghost" to="/download#driver">Get the Driver App</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
