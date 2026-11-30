import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { PRODUCTS } from '../data/products';
import { packUrl } from '../logic/packCode';
import ProductMark from '../components/ProductMark';

// Printable demo pack codes: stick one on a real bottle for the interview demo.
export default function Codes({ go }) {
  const [codes, setCodes] = useState({});

  useEffect(() => {
    let alive = true;
    Promise.all(
      PRODUCTS.map(async (p) => [p.id, await QRCode.toDataURL(packUrl(p.id), { margin: 1, width: 320, color: { dark: '#15202b', light: '#ffffff' } })])
    ).then((pairs) => alive && setCodes(Object.fromEntries(pairs)));
    return () => {
      alive = false;
    };
  }, []);

  const local = /^(localhost|127\.)/.test(window.location.hostname);

  return (
    <section className="stack">
      <div className="head no-print">
        <p className="where"><b>Demo pack codes.</b> Print these and stick one on a bottle for your demo.</p>
        <h2>One code per product</h2>
        {local && (
          <p className="urgent">
            These codes point to this computer (localhost), so a phone's camera app can't open them. They still work
            with the in-app scanner. Once the app is online, these codes will open it on any phone.
          </p>
        )}
      </div>

      <div className="codes">
        {PRODUCTS.map((p) => (
          <figure key={p.id} className="code">
            {codes[p.id] ? <img src={codes[p.id]} alt={`QR code for ${p.name}`} /> : <div className="code-wait" />}
            <figcaption>
              <ProductMark product={p} className="mark small-mark" />
              <span>
                <b>{p.name}</b>
                <small>Scan to check it suits you</small>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="no-print stack">
        <button className="go" onClick={() => window.print()}>Print or save as PDF</button>
        <button className="textlink back" onClick={() => go('team')}>← Back</button>
      </div>
    </section>
  );
}
