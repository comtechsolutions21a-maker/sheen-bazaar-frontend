import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSEO } from '../utils/useSEO';
import { useAuth } from '../context/AuthContext';
import { api } from '../api/client';

// ── Business details shown on every policy page (edit here if they change) ──
const BIZ = {
  brand: 'Sheen Bazaar',
  site: 'sheenbazaar.online',
  company: 'ComTech SoluTions',
  address: 'Soyan Wandevalgam, Anantnag, Jammu & Kashmir 192202, India',
  email: 'support@sheenbazaar.online',
  phone: '+91 94194 57578',
  grievanceOfficer: 'Anjum Rashid Laway',
  updated: '13 December 2026',
};

const P = ({ children }) => <p style={{ margin: '0 0 12px', lineHeight: 1.7, color: '#3B2A35' }}>{children}</p>;
const UL = ({ items }) => (
  <ul style={{ margin: '0 0 14px', paddingLeft: 20, lineHeight: 1.7, color: '#3B2A35' }}>
    {items.map((t, i) => <li key={i} style={{ marginBottom: 4 }}>{t}</li>)}
  </ul>
);
const H = ({ children }) => <h2 style={{ fontSize: 17, fontWeight: 800, margin: '22px 0 8px', color: '#1A0A12' }}>{children}</h2>;

const Contact = () => (
  <div style={{ background: '#FFF6FA', border: '1.5px solid #F3D5E4', borderRadius: 12, padding: '14px 16px', margin: '18px 0 0', lineHeight: 1.7, fontSize: 14 }}>
    <b>{BIZ.brand}</b> is operated by <b>{BIZ.company}</b><br />
    {BIZ.address}<br />
    Email: <a href={`mailto:${BIZ.email}`}>{BIZ.email}</a> · Phone: <a href={`tel:${BIZ.phone.replace(/\s/g, '')}`}>{BIZ.phone}</a><br />
    Grievance Officer: {BIZ.grievanceOfficer} ({BIZ.email}) — we acknowledge complaints within 48 hours and aim to resolve them within 30 days.
  </div>
);

function Privacy() {
  return <>
    <P>This Privacy Policy explains what information {BIZ.brand} (website {BIZ.site} and the Sheen Bazaar Android app) collects, why we collect it, who we share it with and the choices you have. By using {BIZ.brand} you agree to this policy.</P>
    <H>1. Information we collect</H>
    <UL items={[
      <><b>Account details:</b> name, email address, phone number and password (stored encrypted). If you sign in with Google, Facebook or X, we receive your name, email and profile picture from that service.</>,
      <><b>Orders and addresses:</b> delivery addresses, items ordered, order history, returns and reviews (including photos you choose to upload).</>,
      <><b>Payments:</b> payments are processed by Razorpay or Cashfree. We do <b>not</b> see or store your card number, UPI PIN or bank password — we only keep the payment ID and status.</>,
      <><b>Sellers and resellers:</b> business name, GST/PAN/MSME numbers, pickup address, bank proof and identity documents (PAN, Aadhaar) for verification and payouts.</>,
      <><b>Location (optional):</b> only if you allow it, to fill in your pincode and check delivery. We do not track your location in the background.</>,
      <><b>Camera / photos (optional):</b> only when you choose to upload a photo, for example in a review or seller documents.</>,
      <><b>Notifications (optional):</b> a device token so we can send order updates and offers if you allow notifications.</>,
      <><b>Usage data:</b> pages visited, device and browser type, and your cart and wishlist, to keep the site working and improve it. Small browser storage items and a language cookie remember your settings.</>,
    ]} />
    <H>2. How we use it</H>
    <UL items={[
      'To create your account, process orders and payments, deliver parcels and handle returns and refunds.',
      'To send order emails, SMS and notifications, and — only if you allow — offers and price-drop alerts.',
      'To verify sellers, pay them and prevent fraud and misuse.',
      'To answer your questions (including automatic answers to product questions) and provide customer support.',
      'To meet legal, tax and accounting requirements.',
    ]} />
    <H>3. Who we share it with</H>
    <P>We do <b>not</b> sell your personal data. We share only what is needed with:</P>
    <UL items={[
      <><b>Sellers on {BIZ.brand}:</b> your name, delivery address and phone number for the orders you place with them.</>,
      <><b>Delivery partners:</b> Shiprocket and its courier companies (e.g. Delhivery, Blue Dart, Xpressbees) to deliver and track your parcel.</>,
      <><b>Payment gateways:</b> Razorpay and Cashfree to take and refund payments.</>,
      <><b>Service providers:</b> cloud hosting and database providers, Brevo (emails), Google/Facebook/X (sign-in, if you use it), OpenStreetMap (turning your location into a pincode, if you allow location), browser push services, and an AI service that helps answer product questions.</>,
      'Government or law-enforcement authorities when the law requires it.',
    ]} />
    <H>4. How long we keep it</H>
    <P>We keep your account data while your account is active. When you delete your account we remove your profile, addresses, wishlist, notifications and device tokens. Order and invoice records are kept for up to 8 years because Indian tax laws require it, and then deleted.</P>
    <H>5. Security</H>
    <P>Data is sent over encrypted HTTPS connections, passwords are stored encrypted, and access to seller documents and admin tools is restricted. No system is 100% secure, so please keep your password private.</P>
    <H>6. Your rights and choices</H>
    <UL items={[
      'See and update your name, phone and addresses in your Profile.',
      'Turn notifications or location off at any time in your phone or browser settings.',
      'Unsubscribe from offer emails using the link in the email.',
      <>Delete your account and data — see <Link to="/delete-account">Delete your account</Link>.</>,
      <>Ask for a copy or correction of your data, or raise a complaint, by emailing <a href={`mailto:${BIZ.email}`}>{BIZ.email}</a>.</>,
    ]} />
    <H>7. Children</H>
    <P>{BIZ.brand} is meant for people aged 18 and over. Purchases by minors should be made with a parent or guardian. We do not knowingly collect data from children.</P>
    <H>8. Changes</H>
    <P>We may update this policy. The date at the top shows the latest version; important changes will be announced on the site or app.</P>
    <Contact />
  </>;
}

function Terms() {
  return <>
    <P>These terms apply when you use {BIZ.brand} ({BIZ.site} and the Android app), operated by {BIZ.company}. By using {BIZ.brand}, you agree to them.</P>
    <H>1. Marketplace</H>
    <P>{BIZ.brand} is an online marketplace. Products are sold by independent sellers whose name is shown on the product and order. Sellers are responsible for their product's quality, description, warranty and legal compliance. {BIZ.brand} provides the platform, payments, delivery tracking and customer support.</P>
    <H>2. Your account</H>
    <UL items={[
      'Give correct details and keep your password private. You are responsible for activity on your account.',
      'We may suspend accounts that misuse the platform, place fake orders, abuse offers or harm other users.',
    ]} />
    <H>3. Prices, orders and payment</H>
    <UL items={[
      'Prices are in Indian Rupees and include applicable taxes unless shown otherwise. A delivery fee may apply and is shown before you pay.',
      'An order is confirmed when payment succeeds (or when a Cash on Delivery order is accepted). Sellers or we may cancel an order if a product is unavailable, the price was clearly wrong, or the order looks fraudulent — any amount paid is refunded in full.',
      'Coupons, Spin & Win prizes and referral rewards follow the conditions shown with them and can be withdrawn if misused.',
    ]} />
    <H>4. Delivery, returns and refunds</H>
    <P>See our <Link to="/shipping-policy">Shipping Policy</Link> and <Link to="/refund-policy">Returns & Refund Policy</Link>.</P>
    <H>5. Sellers</H>
    <P>Sellers must complete verification, list only genuine and legal products, ship on time and follow these terms. {BIZ.brand} deducts its commission and the seller's share of shipping from seller payouts as shown in the Seller Dashboard.</P>
    <H>6. Not allowed</H>
    <UL items={['Illegal, counterfeit or dangerous products', 'Fake reviews or misleading listings', 'Trying to hack, overload or copy the platform', 'Using the platform to harass or cheat anyone']} />
    <H>7. Liability</H>
    <P>We work to keep {BIZ.brand} accurate and available but cannot promise it will always be error-free. To the extent the law allows, our liability for any order is limited to the amount you paid for that order.</P>
    <H>8. Law and disputes</H>
    <P>These terms follow the laws of India. Please contact us first so we can try to resolve any problem; otherwise, courts at Anantnag, Jammu & Kashmir have jurisdiction.</P>
    <Contact />
  </>;
}

function Refunds() {
  return <>
    <H>Cancellations</H>
    <UL items={[
      'You can cancel an order any time before it is shipped from the order page.',
      'Prepaid orders cancelled before shipping are refunded in full to the original payment method.',
    ]} />
    <H>Returns</H>
    <UL items={[
      'Most products can be returned within 7 days of delivery if they are damaged, defective, wrong or not as described. Some items (for example innerwear, cosmetics once opened, perishables and personalised products) cannot be returned unless they arrive damaged or wrong — this is shown on the product.',
      'Open the order and tap "Request Return", add the reason and photos. Once approved, a pickup is arranged or we tell you how to send it back.',
      'Items must be unused, with original tags and packaging.',
    ]} />
    <H>Refunds</H>
    <UL items={[
      'After the returned item is received and checked, we start the refund within 2 working days.',
      'Online payments are refunded to the same card, UPI or bank account; banks usually take 5–7 working days to show it.',
      'For Cash on Delivery orders we refund by UPI or bank transfer to the details you give us.',
      'The delivery fee is refunded when the return is due to our or the seller\'s mistake.',
    ]} />
    <Contact />
  </>;
}

function Shipping() {
  return <>
    <UL items={[
      'We deliver across India through Shiprocket and its courier partners (such as Delhivery, Blue Dart, Xpressbees and others). Enter your pincode on a product to check delivery and Cash on Delivery.',
      'Sellers usually pack and hand over orders within 1–3 working days. Delivery normally takes 2–7 working days after shipping, depending on your location; remote areas may take longer.',
      'The delivery fee is shown at checkout. Orders above the free-delivery amount shown on the site ship free.',
      'You get tracking updates by email and notification, and can follow your parcel live on the order page.',
      'If you are not available or refuse a parcel, the courier will try again or return it to the seller. Repeated refusals of Cash on Delivery orders may lead to COD being turned off for your account.',
      'Contact us if your parcel is late, damaged or missing — we will follow up with the courier.',
    ]} />
    <Contact />
  </>;
}

function DeleteAccount() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  async function doDelete() {
    setBusy(true); setMsg(null);
    try {
      await api.deleteMyAccount(confirm);
      setMsg({ ok: true, text: 'Your account has been deleted. Thank you for using Sheen Bazaar.' });
      setTimeout(() => { logout(); navigate('/'); }, 2500);
    } catch (e) {
      setMsg({ ok: false, text: e.message || 'Could not delete the account. Please try again or contact support.' });
    } finally { setBusy(false); }
  }

  return <>
    <P>You can delete your {BIZ.brand} account and personal data at any time, from the website or the Sheen Bazaar app.</P>
    <H>How to delete your account</H>
    <UL items={[
      <>Log in, open this page (<b>{BIZ.site}/delete-account</b>, also linked from your Profile), type <b>DELETE</b> and press the button below.</>,
      <>Or email <a href={`mailto:${BIZ.email}?subject=Delete my account`}>{BIZ.email}</a> from your registered email address with the subject "Delete my account". We delete it within 7 days.</>,
    ]} />
    <H>What is deleted</H>
    <UL items={['Your profile (name, email, phone, password, profile picture)', 'Saved addresses, cart, wishlist, price alerts', 'Notifications and device tokens', 'Seller documents and pickup address (for sellers); your products are removed from the store']} />
    <H>What is kept</H>
    <P>Order and invoice records are kept for up to 8 years because Indian tax law requires it, then deleted. Before deleting, all your orders must be delivered or cancelled, wallet balance used, and (for sellers) payouts settled.</P>

    <div style={{ background: '#fff', border: '1.5px solid #F3D5E4', borderRadius: 14, padding: 18, marginTop: 18 }}>
      {!user ? (
        <P><Link to="/login" style={{ fontWeight: 800 }}>Log in</Link> to delete your account here, or use the email option above.</P>
      ) : (
        <>
          <div style={{ fontWeight: 800, marginBottom: 6 }}>Delete account for {user.email}</div>
          <div style={{ fontSize: 13, color: '#8A7A87', marginBottom: 10 }}>This cannot be undone. Type <b>DELETE</b> to confirm.</div>
          <input value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="DELETE"
            style={{ width: '100%', maxWidth: 260, padding: '10px 12px', borderRadius: 10, border: '1.5px solid #E5C9D7', fontSize: 15, marginBottom: 10 }} />
          <div>
            <button type="button" disabled={busy || confirm.trim().toUpperCase() !== 'DELETE'} onClick={doDelete}
              style={{ background: '#C62828', color: '#fff', border: 'none', borderRadius: 10, padding: '11px 18px', fontWeight: 800, cursor: 'pointer', opacity: (busy || confirm.trim().toUpperCase() !== 'DELETE') ? 0.5 : 1 }}>
              {busy ? 'Deleting…' : 'Permanently delete my account'}
            </button>
          </div>
        </>
      )}
      {msg && <div style={{ marginTop: 12, fontSize: 14, fontWeight: 600, color: msg.ok ? '#15803d' : '#C62828' }}>{msg.text}</div>}
    </div>
    <Contact />
  </>;
}

const PAGES = {
  '/privacy-policy': { title: 'Privacy Policy', body: Privacy },
  '/terms': { title: 'Terms & Conditions', body: Terms },
  '/refund-policy': { title: 'Returns, Refunds & Cancellation', body: Refunds },
  '/shipping-policy': { title: 'Shipping Policy', body: Shipping },
  '/delete-account': { title: 'Delete your account', body: DeleteAccount },
};

export default function Policies() {
  const { pathname } = useLocation();
  const page = PAGES[pathname.replace(/\/+$/, '')] || PAGES['/privacy-policy'];
  useSEO(page.title, `${page.title} — ${BIZ.brand}`);
  const Body = page.body;
  return (
    <div style={{ maxWidth: 820, margin: '0 auto', padding: '28px 18px 60px', fontSize: 15 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
        {Object.entries(PAGES).map(([to, p]) => (
          <Link key={to} to={to} style={{ fontSize: 12.5, fontWeight: 700, padding: '6px 12px', borderRadius: 50, textDecoration: 'none',
            background: p === page ? '#B5006E' : '#FFF0F7', color: p === page ? '#fff' : '#B5006E' }}>{p.title}</Link>
        ))}
      </div>
      <h1 style={{ fontSize: 26, fontWeight: 900, margin: '0 0 4px', color: '#1A0A12' }}>{page.title}</h1>
      <div style={{ fontSize: 12.5, color: '#8A7A87', marginBottom: 16 }}>Last updated: {BIZ.updated}</div>
      <Body />
    </div>
  );
}
