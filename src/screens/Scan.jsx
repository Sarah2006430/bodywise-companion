import { useEffect, useRef, useState } from 'react';
import jsQR from 'jsqr';
import { getProduct } from '../data/products';
import { productFromCode } from '../logic/packCode';

export default function Scan({ update, go }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [status, setStatus] = useState('starting'); // starting | scanning | denied | unsupported | wrong
  const [found, setFound] = useState(null);

  useEffect(() => {
    let stream;
    let frame;
    let stopped = false;

    const tick = () => {
      if (stopped) return;
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (video && canvas && video.readyState === video.HAVE_ENOUGH_DATA) {
        const w = video.videoWidth;
        const h = video.videoHeight;
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(video, 0, 0, w, h);
        const code = jsQR(ctx.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: 'dontInvert' });
        if (code?.data) {
          const id = productFromCode(code.data);
          if (id) {
            stopped = true;
            setFound(id);
            stream?.getTracks().forEach((t) => t.stop());
            return;
          }
          setStatus('wrong');
        }
      }
      frame = requestAnimationFrame(tick);
    };

    (async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        setStatus('unsupported');
        return;
      }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
        if (stopped) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        const video = videoRef.current;
        video.srcObject = stream;
        await video.play();
        setStatus('scanning');
        frame = requestAnimationFrame(tick);
      } catch (e) {
        setStatus(e?.name === 'NotAllowedError' ? 'denied' : 'unsupported');
      }
    })();

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  if (found) {
    const p = getProduct(found);
    return (
      <section className="stack">
        <div className="found">
          <p className="where"><b>Found it.</b></p>
          <h2>{p.name}</h2>
          <p className="soft">{p.concern}</p>
        </div>
        <button
          className="go"
          onClick={() => {
            update({ productId: found, answers: {}, result: null });
            go('quiz');
          }}
        >
          Check if it suits me
        </button>
        <button className="textlink back" onClick={() => go('pick')}>Not this one? Pick from the list</button>
      </section>
    );
  }

  return (
    <section className="stack">
      <div className="head">
        <p className="where"><b>Scan your pack.</b> Point the camera at the code on the bottle or box.</p>
      </div>

      <div className="viewfinder">
        <video ref={videoRef} playsInline muted aria-label="Camera view" />
        <canvas ref={canvasRef} hidden />
        <span className="corners" aria-hidden="true" />
        {!['scanning', 'wrong'].includes(status) && (
          <p className="vf-msg">
            {status === 'starting' && 'Starting the camera…'}
            {status === 'denied' && 'Camera access was blocked. Allow it in your browser settings, or pick your product from the list.'}
            {status === 'unsupported' && "This browser can't use the camera here. Pick your product from the list instead."}
          </p>
        )}
      </div>
      {status === 'wrong' && <p className="error" role="status">That code isn't a Bodywise pack code. Try the code on the label.</p>}

      <button className="textlink" onClick={() => go('pick')}>Pick from the list instead</button>
    </section>
  );
}
