import "../css/service-closed.css";

const SUPPORT_EMAIL = "clubpass@rewardland.sg";

/**
 * Clubpass has stopped operating. Every URL renders this page (see routes.jsx);
 * the old routes are commented out there, not deleted.
 */
export default function ServiceClosed() {
  return (
    <div className="cpx-page">
      <title>Clubpass has closed</title>
      <meta name="robots" content="noindex" />

      <div className="cpx-card">
        <img className="cpx-logo" src="/images/cp-rw-logo.png" alt="Clubpass by RewardLand" />

        <h1>Clubpass is no longer operating.</h1>

        <p>
          We have stopped running Clubpass. Memberships, events and bookings are no longer
          available on this site.
        </p>

        <p>Thank you to everyone who joined us along the way.</p>

        <p className="cpx-contact">
          Questions? Email us at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
        </p>
      </div>
    </div>
  );
}
