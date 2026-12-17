import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { APPS, TESTFLIGHT_APP_URL, DOWNLOAD_PATH } from '../config/apps';
import { usePageMeta } from '../hooks/usePageMeta';
import './DownloadPage.css';

// Which device is reading the page, only to show the right note above the
// apps. Nothing is hidden or blocked: every visitor sees both links.
function detectDevice() {
  if (typeof navigator === 'undefined') return 'desktop';
  const ua = navigator.userAgent || '';
  if (/android/i.test(ua)) return 'android';
  if (/iphone|ipod/i.test(ua)) return 'iphone';
  // iPadOS reports itself as a Mac; a touch screen gives it away.
  if (/ipad/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return 'ipad';
  return 'desktop';
}

const PAGE_URL = `flashdelivery.co.za${DOWNLOAD_PATH}`;

const STEPS = [
  {
    title: 'Get TestFlight',
    body: 'Install TestFlight, Apple’s free app for trying apps before they reach the App Store.',
    action: { href: TESTFLIGHT_APP_URL, label: 'Get TestFlight' },
  },
  {
    title: 'Tap your app',
    body: 'Come back here and tap “Get the FLASH app” or “Get the Driver app”. It opens in TestFlight.',
  },
  {
    title: 'Accept and install',
    body: 'In TestFlight, tap Accept, then Install. Open Flash and create your account.',
  },
];

const GOOD_TO_KNOW = [
  {
    title: 'It’s free',
    body: 'Both apps are free to download. TestFlight is Apple’s own way of sharing an app before its App Store release, so it’s safe to install.',
  },
  {
    title: 'iPhone only, for now',
    body: 'Flash is on iPhone first. Android is coming. Join the list and we’ll tell you the moment it’s ready.',
    link: { to: '/#waitlist', label: 'Join the list' },
  },
  {
    title: 'Gqeberha only',
    body: 'Flash delivers across Gqeberha (Port Elizabeth). Orders are delivered between 07:00 and 19:00.',
  },
  {
    title: '“This beta is full”?',
    body: 'We keep the beta small so every order gets proper attention. If Apple says the beta is full, join the list and we’ll let you know when a spot opens.',
    link: { to: '/#waitlist', label: 'Join the list' },
  },
  {
    title: 'For drivers',
    body: 'After you sign up in the Driver app, upload your documents there. We check every driver before they can take orders.',
    link: { to: '/drivers', label: 'Driver requirements' },
  },
  {
    title: 'Stuck?',
    body: 'If anything doesn’t work, send us a message and we’ll help you get set up.',
    link: { to: '/contact', label: 'Contact us' },
  },
];

function DeviceNote({ device }) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(`https://${PAGE_URL}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  if (device === 'android') {
    return (
      <div className="dl-note dl-note--warn" role="note">
        <strong>You&rsquo;re on Android.</strong> Flash is iPhone-only for now, so these links
        won&rsquo;t install on this phone. Android is coming.{' '}
        <Link to="/#waitlist">Join the list</Link> and we&rsquo;ll tell you first.
      </div>
    );
  }

  if (device === 'desktop' || device === 'ipad') {
    return (
      <div className="dl-note" role="note">
        <span>
          <strong>{device === 'ipad' ? 'Flash is made for iPhone.' : 'On a computer?'}</strong>{' '}
          Open <span className="dl-note__url">{PAGE_URL}</span> on your iPhone to install.
        </span>
        {navigator.clipboard && (
          <button type="button" className="dl-note__copy" onClick={copyLink}>
            {copied ? 'Link copied' : 'Copy link'}
          </button>
        )}
      </div>
    );
  }

  return null;
}

function AppCard({ app }) {
  return (
    <article id={app.key} className={`dl-card dl-card--${app.key}`}>
      <span className="dl-card__audience">{app.audience}</span>
      <h2 className="dl-card__name">{app.name}</h2>
      <p className="dl-card__blurb">{app.blurb}</p>
      <a className="btn btn--primary btn--lg dl-card__cta" href={app.url}>
        {app.cta}
      </a>
      <span className="dl-card__fine">iPhone · Free · Opens in Apple TestFlight</span>
    </article>
  );
}

export default function DownloadPage() {
  usePageMeta(
    'Get the Flash App — iPhone Beta | Gqeberha, Port Elizabeth',
    'Download Flash on iPhone. Get the Flash shopping app or the Flash Driver app through Apple TestFlight — free, in beta, in Gqeberha. Android coming soon.'
  );

  const [device] = useState(detectDevice);

  return (
    <>
      <PageHeader
        crumb="Get the App"
        eyebrow="Now on iPhone · Beta"
        title="Get Flash on your iPhone."
        lede="Both Flash apps are live in beta on iPhone through Apple’s TestFlight. It’s free and takes about a minute. Android is coming later."
      />

      <section className="dl-apps" style={{ paddingTop: 0 }}>
        <div className="container">
          <DeviceNote device={device} />
          <div className="dl-grid">
            <Reveal><AppCard app={APPS.customer} /></Reveal>
            <Reveal delay={100}><AppCard app={APPS.driver} /></Reveal>
          </div>
        </div>
      </section>

      <section className="section--alt">
        <div className="container">
          <Reveal className="section-eyebrow">How to install</Reveal>
          <Reveal as="h2" delay={80} className="section-heading">Three taps. About a minute.</Reveal>

          <ol className="dl-steps">
            {STEPS.map((step, i) => (
              <Reveal as="li" key={step.title} delay={120 + i * 80} className="dl-step">
                <span className="dl-step__num" aria-hidden="true">{i + 1}</span>
                <h3 className="dl-step__title">{step.title}</h3>
                <p className="dl-step__body">{step.body}</p>
                {step.action && (
                  <a className="btn dl-step__action" href={step.action.href}>
                    {step.action.label}
                  </a>
                )}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section>
        <div className="container">
          <Reveal className="section-eyebrow">Good to know</Reveal>
          <Reveal as="h2" delay={80} className="section-heading">Before you install.</Reveal>

          <div className="dl-faq">
            {GOOD_TO_KNOW.map((item, i) => (
              <Reveal key={item.title} delay={100 + i * 60} className="dl-faq__item">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                {item.link && <Link to={item.link.to}>{item.link.label} &rarr;</Link>}
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
