import { useCallback, useEffect, useRef, useState } from "react";
import { asset } from "./lib/asset.js";
import { isValidDob, isValidPhone } from "./lib/phone.js";
import { appointmentWhen, slotList } from "./lib/slots.js";
import Home from "./screens/Home.jsx";
import VirtualCare from "./screens/VirtualCare.jsx";
import Book from "./screens/Book.jsx";
import { Confirmed, Insurance, Otp, Patient, Phone, Reason, Review } from "./screens/Intake.jsx";
import { VisitUI, Waiting } from "./screens/VisitStage.jsx";

const IDLE_MS = 60_000;
const DEMO_RESET_SECONDS = 20;
const STILL_FALLBACK_MS = 8000;

function freshState() {
  return {
    screen: "home",
    returnTo: "home",
    visitType: "Urgent Care Telehealth",
    day: slotList(0).length ? "today" : "tomorrow",
    slot: null,
    showAllSlots: false,
    reason: "Sore throat and a cough",
    phone: "5555555555",
    phoneError: false,
    code: "1234",
    codeError: false,
    first: "Alex",
    last: "Demo",
    dob: "01/15/1990",
    sex: "Female",
    patientError: "",
    coverage: "self",
    memberId: "DEMO123456",
    consent: true,
    consentError: false,
  };
}

export default function App() {
  const [state, setState] = useState(freshState);
  const [now, setNow] = useState(() => new Date());
  const [cam, setCam] = useState(null);
  const [muted, setMuted] = useState(false);
  const [camOn, setCamOn] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const [needsGesture, setNeedsGesture] = useState(false);
  const [demoComplete, setDemoComplete] = useState(false);
  const [holdFrame, setHoldFrame] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(DEMO_RESET_SECONDS);
  const [elapsed, setElapsed] = useState(0);
  const videoRef = useRef(null);
  const layerRef = useRef(null);
  const selfRef = useRef(null);
  const camRef = useRef(null);
  const startedRef = useRef(0);
  const holdTimer = useRef(0);

  const reset = useCallback(() => {
    const stream = camRef.current;
    camRef.current = null;
    stream?.getTracks().forEach((track) => track.stop());
    const video = videoRef.current;
    if (video) {
      video.pause();
      layerRef.current?.classList.remove("live");
      try { video.currentTime = 0; } catch { /* not seekable yet */ }
    }
    setCam(null);
    setMuted(false);
    setCamOn(true);
    clearTimeout(holdTimer.current);
    setVideoFailed(false);
    setNeedsGesture(false);
    setHoldFrame(false);
    setDemoComplete(false);
    setElapsed(0);
    setSecondsLeft(DEMO_RESET_SECONDS);
    setNow(new Date());
    setState(freshState());
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.body.classList.toggle("lock", state.screen === "visit" || state.screen === "waiting");
  }, [state.screen]);

  useEffect(() => {
    if (demoComplete) return undefined;
    let timer = setTimeout(reset, IDLE_MS);
    const bump = () => {
      clearTimeout(timer);
      timer = setTimeout(reset, IDLE_MS);
    };
    const events = ["pointerdown", "keydown", "touchstart"];
    events.forEach((event) => window.addEventListener(event, bump, { passive: true }));
    return () => {
      clearTimeout(timer);
      events.forEach((event) => window.removeEventListener(event, bump));
    };
  }, [demoComplete, state.screen, reset]);

  useEffect(() => {
    if (!demoComplete) return undefined;
    const started = Date.now();
    setSecondsLeft(DEMO_RESET_SECONDS);
    const id = setInterval(() => {
      const remain = DEMO_RESET_SECONDS - Math.floor((Date.now() - started) / 1000);
      if (remain <= 0) {
        clearInterval(id);
        reset();
      } else {
        setSecondsLeft(remain);
      }
    }, 250);
    return () => clearInterval(id);
  }, [demoComplete, reset]);

  useEffect(() => {
    if (state.screen !== "visit" || !videoFailed || demoComplete) return undefined;
    const id = setTimeout(() => setDemoComplete(true), STILL_FALLBACK_MS);
    return () => clearTimeout(id);
  }, [state.screen, videoFailed, demoComplete]);

  useEffect(() => {
    if (state.screen !== "visit" || demoComplete) return undefined;
    const id = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startedRef.current) / 1000));
    }, 500);
    return () => clearInterval(id);
  }, [state.screen, demoComplete]);

  function patch(partial) {
    setState((current) => ({ ...current, ...partial }));
  }

  function go(screen) {
    setState((current) => ({ ...current, screen }));
  }

  function startBooking(visitType, returnTo) {
    setState((current) => ({
      ...current,
      screen: "book",
      visitType,
      returnTo,
      showAllSlots: false,
    }));
  }

  const dayOffset = state.day === "tomorrow" ? 1 : 0;
  const subtitle = state.slot ? appointmentWhen(dayOffset, state.slot, now) : "Book your visit";

  function playFromGesture() {
    const video = videoRef.current;
    if (!video || videoFailed) return;
    layerRef.current?.classList.add("live");
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.muted = false;
    video.volume = 1;
    try { video.currentTime = 0; } catch { /* ignore */ }
    const pending = video.play();
    if (pending && typeof pending.catch === "function") {
      pending.then(() => setNeedsGesture(false)).catch(() => setNeedsGesture(true));
    }
  }

  function enterVisit() {
    playFromGesture();
    startedRef.current = Date.now();
    setElapsed(0);
    setDemoComplete(false);
    go("visit");
    const devices = navigator.mediaDevices;
    if (devices?.getUserMedia) {
      devices.getUserMedia({ video: { facingMode: "user" }, audio: false })
        .then((stream) => {
          camRef.current = stream;
          setCam(stream);
          setCamOn(true);
        })
        .catch(() => setCam(null));
    }
  }

  function onVideoEnded() {
    videoRef.current?.pause();
    setHoldFrame(true);
    clearTimeout(holdTimer.current);
    holdTimer.current = setTimeout(() => setDemoComplete(true), 1200);
  }

  function toggleCamera() {
    const stream = camRef.current;
    if (!stream) {
      navigator.mediaDevices?.getUserMedia?.({ video: { facingMode: "user" }, audio: false })
        .then((next) => {
          camRef.current = next;
          setCam(next);
          setCamOn(true);
        })
        .catch(() => {});
      return;
    }
    const nextOn = !camOn;
    stream.getVideoTracks().forEach((track) => { track.enabled = nextOn; });
    setCamOn(nextOn);
  }

  function toggleMute() {
    const video = videoRef.current;
    const next = !muted;
    if (video) video.muted = next;
    setMuted(next);
  }

  let screenView = null;
  if (state.screen === "home") {
    screenView = (
      <Home
        onHome={() => go("home")}
        onVirtual={() => go("virtual")}
        onTelehealth={() => startBooking("Urgent Care Telehealth", "home")}
        onWeightLoss={() => startBooking("Weight Loss", "home")}
      />
    );
  } else if (state.screen === "virtual") {
    screenView = (
      <VirtualCare
        now={now}
        onHome={() => go("home")}
        onVirtual={() => go("virtual")}
        onSchedule={() => startBooking("Urgent Care Telehealth", "virtual")}
      />
    );
  } else if (state.screen === "book") {
    screenView = (
      <Book
        state={state}
        now={now}
        onBack={() => go(state.returnTo)}
        onPatch={patch}
        onPick={(slot) => patch({ slot, screen: "reason" })}
      />
    );
  } else if (state.screen === "reason") {
    screenView = (
      <Reason state={state} subtitle={subtitle} onBack={() => go("book")} onPatch={patch} onContinue={() => go("phone")} />
    );
  } else if (state.screen === "phone") {
    screenView = (
      <Phone
        state={state}
        subtitle={subtitle}
        onBack={() => go("reason")}
        onPatch={patch}
        onContinue={() => {
          if (!isValidPhone(state.phone)) patch({ phoneError: true });
          else go("otp");
        }}
      />
    );
  } else if (state.screen === "otp") {
    screenView = (
      <Otp
        state={state}
        subtitle={subtitle}
        onBack={() => go("phone")}
        onPatch={patch}
        onWrong={() => patch({ screen: "phone", phoneError: false })}
        onContinue={() => {
          if (!/^\d{4}$/.test(state.code)) patch({ codeError: true });
          else go("patient");
        }}
      />
    );
  } else if (state.screen === "patient") {
    screenView = (
      <Patient
        state={state}
        subtitle={subtitle}
        onBack={() => go("otp")}
        onPatch={patch}
        onContinue={() => {
          if (!state.first.trim() || !state.last.trim()) patch({ patientError: "Enter a first and last name" });
          else if (!isValidDob(state.dob)) patch({ patientError: "Enter a date of birth as MM/DD/YYYY" });
          else go("insurance");
        }}
      />
    );
  } else if (state.screen === "insurance") {
    screenView = (
      <Insurance state={state} subtitle={subtitle} onBack={() => go("patient")} onPatch={patch} onContinue={() => go("review")} />
    );
  } else if (state.screen === "review") {
    screenView = (
      <Review
        state={state}
        subtitle={subtitle}
        onBack={() => go("insurance")}
        onPatch={patch}
        onContinue={() => {
          if (!state.consent) patch({ consentError: true });
          else go("confirmed");
        }}
      />
    );
  } else if (state.screen === "confirmed") {
    screenView = (
      <Confirmed
        subtitle={subtitle}
        visitType={state.visitType}
        onBack={() => go("review")}
        onContinue={() => go("waiting")}
      />
    );
  } else if (state.screen === "waiting") {
    screenView = (
      <Waiting subtitle={subtitle} onBack={() => go("confirmed")} onEnter={enterVisit} />
    );
  }

  return (
    <>
      <div ref={layerRef} className={state.screen === "visit" ? "video-layer live" : "video-layer"}>
        <video
          ref={videoRef}
          className="provider-video"
          src={asset("media/provider.mp4")}
          poster={asset("media/provider-last-frame.jpg")}
          playsInline
          preload="auto"
          onEnded={onVideoEnded}
          onError={() => setVideoFailed(true)}
        />
      </div>
      {screenView}
      {state.screen === "visit" && (
        <VisitUI
          state={state}
          elapsed={elapsed}
          muted={muted}
          camOn={camOn}
          cam={cam}
          videoFailed={videoFailed}
          needsGesture={needsGesture}
          demoComplete={demoComplete}
          holdFrame={holdFrame}
          secondsLeft={secondsLeft}
          onMute={toggleMute}
          onCamera={toggleCamera}
          onEnd={() => {
            videoRef.current?.pause();
            setDemoComplete(true);
          }}
          onPlay={playFromGesture}
          onRestart={reset}
          selfRef={selfRef}
        />
      )}
      <div className="demo-badge" aria-hidden="true">DEMO</div>
    </>
  );
}
