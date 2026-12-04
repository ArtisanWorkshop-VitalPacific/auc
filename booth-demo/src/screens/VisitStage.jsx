import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { asset, VIRTUAL_CARE_URL } from "../lib/asset.js";
import { CamIcon, ChevronLeft, EndIcon, MicIcon } from "../components/Icons.jsx";

export function Waiting({ subtitle, onBack, onEnter }) {
  return (
    <div className="solv-shell waiting" data-screen="waiting">
      <button type="button" className="wait-back" onClick={onBack} aria-label="Back"><ChevronLeft /></button>
      <section className="solv-card wait-card">
        <img className="solv-logo top" src={asset("images/logo.svg")} alt="" />
        <div className="provider-photo">
          <img src={asset("media/massihi.jpg")} alt="Dr. Artin Massihi, MD" />
        </div>
        <h2 className="prompt center">Your provider is joining</h2>
        <p className="provider-id">Dr. Artin Massihi, MD · Emergency Physician</p>
        <p className="confirm-when">{subtitle}</p>
        <button type="button" className="solv-btn" data-testid="enter-visit" onClick={onEnter}>
          Enter visit
        </button>
      </section>
    </div>
  );
}

function clock(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function VisitUI({
  state,
  elapsed,
  muted,
  camOn,
  cam,
  videoFailed,
  needsGesture,
  demoComplete,
  holdFrame,
  secondsLeft,
  onMute,
  onCamera,
  onEnd,
  onPlay,
  onRestart,
  selfRef,
}) {
  const [qr, setQr] = useState("");
  useEffect(() => {
    if (!demoComplete) return undefined;
    let stop = false;
    QRCode.toDataURL(VIRTUAL_CARE_URL, {
      margin: 1,
      width: 360,
      errorCorrectionLevel: "M",
      color: { dark: "#111111", light: "#ffffff" },
    }).then((url) => {
      if (!stop) setQr(url);
    }).catch(() => {});
    return () => { stop = true; };
  }, [demoComplete]);

  useEffect(() => {
    const node = selfRef.current;
    if (node && cam) node.srcObject = cam;
  }, [cam, selfRef, camOn]);

  const initial = `${state.first.slice(0, 1)}${state.last.slice(0, 1)}`.toUpperCase() || "AD";

  return (
    <div className="visit-ui" data-screen="visit">
      {(videoFailed || holdFrame) && (
        <img className="still-fallback" src={asset("media/provider-last-frame.jpg")} alt="Dr. Artin Massihi, MD" />
      )}
      <div className="visit-top">
        <div>
          <strong>Dr. Artin Massihi, MD</strong>
          <span>Emergency Physician · {clock(elapsed)}</span>
        </div>
      </div>
      <div className="self-view">
        {cam && camOn ? (
          <video ref={selfRef} autoPlay playsInline muted />
        ) : (
          <div className="avatar" aria-hidden="true">{initial}</div>
        )}
        <span>You</span>
      </div>
      <div className="visit-controls">
        <button type="button" className={muted ? "ctrl off" : "ctrl"} onClick={onMute} aria-label={muted ? "Unmute provider audio" : "Mute provider audio"} aria-pressed={muted}>
          <MicIcon off={muted} />
        </button>
        <button type="button" className={!camOn ? "ctrl off" : "ctrl"} onClick={onCamera} aria-label={camOn ? "Turn camera off" : "Turn camera on"} aria-pressed={!camOn}>
          <CamIcon off={!camOn} />
        </button>
        <button type="button" className="ctrl end" onClick={onEnd} aria-label="End visit" data-testid="end-visit">
          <EndIcon />
        </button>
      </div>
      {needsGesture && !demoComplete && (
        <button type="button" className="tap-sound" onClick={onPlay}>Tap to play with sound</button>
      )}
      {demoComplete && (
        <div className="overlay" data-testid="demo-complete" role="dialog" aria-label="Demo complete">
          <div className="overlay-card">
            <p className="eyebrow">Accelerated Urgent Care</p>
            <h2>Demo complete</h2>
            <p className="sub">Scan to open virtual care on your phone. This iPad will return to the start.</p>
            {qr ? <img className="qr" src={qr} alt="QR code for acceleratedurgentcare.com/virtual-care" /> : <div className="qr placeholder" />}
            <p className="qr-url">acceleratedurgentcare.com/virtual-care</p>
            <p className="countdown" role="status">Starting over in {secondsLeft}s</p>
            <button type="button" className="solv-btn" data-testid="start-over" onClick={onRestart}>Start over</button>
          </div>
        </div>
      )}
    </div>
  );
}
