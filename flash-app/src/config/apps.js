// The Flash apps, in one place. Every "get the app" button on the site reads
// from here, so a link only ever has to change in this file.
//
// For now both apps are iPhone-only betas, shared through Apple's TestFlight
// public links. Each link has a tester limit set in App Store Connect; once
// it is reached, Apple's page says "This beta is full". The download page
// explains that, and points Android users to the waitlist.

export const TESTFLIGHT_APP_URL = 'https://apps.apple.com/app/testflight/id899247664';

export const APPS = {
  customer: {
    key: 'customer',
    name: 'FLASH',
    audience: 'For shoppers',
    blurb: 'Shop clothing from Gqeberha sellers and get it delivered the same day.',
    url: 'https://testflight.apple.com/join/KR5Srzw6',
    cta: 'Get the FLASH app',
  },
  driver: {
    key: 'driver',
    name: 'FLASH Driver',
    audience: 'For drivers',
    blurb: 'Deliver Flash orders around Gqeberha on your own hours.',
    url: 'https://testflight.apple.com/join/dcGzhnEH',
    cta: 'Get the Driver app',
  },
};

// The short page people can be sent to: flashdelivery.co.za/download
// (/app and /get show the same page).
export const DOWNLOAD_PATH = '/download';
