import PageHeader from './PageHeader.jsx';

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        sub="How we collect, use and protect your personal information when you use Trader AI."
      />

      <section className="legal">
        <div className="container">
          <div className="legal__body" data-reveal>
            <p className="legal__updated">Last updated: November 2026</p>

            <h2>1. Information we collect</h2>
            <p>
              When you register, we ask for basic contact details only: your first name, last name,
              email address and phone number. We do not ask for passwords, credit card details or
              other sensitive financial information during sign up.
            </p>

            <h2>2. How we use your information</h2>
            <p>
              We use your details to set up and run your account, to communicate with you about the
              platform, and to provide the market research tools and educational resources you have
              requested.
            </p>

            <h2>3. Analytics and market data</h2>
            <p>
              We use Google Analytics 4 to understand how people use the site. It records which
              pages are visited, how long people stay, the approximate location of the visit and the
              type of device used. Your IP address is sent to Google as part of this service.
            </p>
            <p>
              Google Analytics uses cookies and similar storage. We do not use advertising pixels,
              and we do not sell this data. You can block analytics with a browser extension or your
              browser's privacy settings.
            </p>
            <p>
              The live reference prices in the Market Workspace section are provided by TradingView.
              When that section loads, your browser requests data from TradingView, which receives
              your IP address and may use cookies or similar storage as part of the widget. We use
              the data only to display prices, and we do not send your contact details. TradingView
              applies its own privacy policy to the widget.
            </p>
            <p>
              The homepage loads a browser call widget from visitor-ring-demo-2.pages.dev. The widget
              may ask for permission to call you while you are on the site, store a consent
              preference and an anonymous identifier in your browser, and connect to its API, which
              receives your IP address. We do not send your registration details to the widget.
            </p>

            <h2>4. What we do not do</h2>
            <p>
              We do not sell your personal information, and we do not use your details for purposes
              unrelated to the platform without your consent.
            </p>

            <h2>5. Security</h2>
            <p>
              We follow modern security and privacy practices to keep your information protected,
              and we only retain data for as long as it is reasonably needed to provide the service.
            </p>

            <h2>6. Your rights</h2>
            <p>
              You may request access to, or correction of, the personal information we hold about
              you at any time by contacting our team. We will respond during business hours.
            </p>

            <h2>7. Contact</h2>
            <p>
              Questions about this policy? Reach us at{' '}
              <a href="mailto:support@ausietraderai.com">Contact Support</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
