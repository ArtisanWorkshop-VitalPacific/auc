import SolvFrame, { Continue } from "../components/SolvFrame.jsx";
import { PhoneMark } from "../components/Icons.jsx";
import { asset } from "../lib/asset.js";
import { formatDob, formatPhone } from "../lib/phone.js";

function Frame({ screen, subtitle, onBack, children }) {
  return (
    <SolvFrame screen={screen} title="Accelerated Urgent Care Telehealth" subtitle={subtitle} onBack={onBack}>
      {children}
    </SolvFrame>
  );
}

export function Reason({ state, subtitle, onBack, onPatch, onContinue }) {
  return (
    <Frame screen="reason" subtitle={subtitle} onBack={onBack}>
      <h2 className="prompt">What brings you in?</h2>
      <p className="sub">This is optional, but helps your provider prepare for your visit.</p>
      <label className="sr" htmlFor="reason">Reason for visit</label>
      <textarea
        id="reason"
        data-testid="reason"
        maxLength={100}
        placeholder="Example: cough, sprained ankle"
        value={state.reason}
        onChange={(e) => onPatch({ reason: e.target.value.slice(0, 100) })}
      />
      <p className="counter">{state.reason.length}/100</p>
      <Continue onClick={onContinue} />
    </Frame>
  );
}

export function Phone({ state, subtitle, onBack, onPatch, onContinue }) {
  return (
    <Frame screen="phone" subtitle={subtitle} onBack={onBack}>
      <h2 className="prompt">How can we reach you about your visit?</h2>
      <p className="sub">If you’ve booked before, we’ll fill in your details</p>
      <div className={state.phoneError ? "field bad" : "field"}>
        <label htmlFor="phone">Mobile phone number</label>
        <input
          id="phone"
          data-testid="phone"
          inputMode="tel"
          autoComplete="off"
          autoCorrect="off"
          spellCheck="false"
          value={formatPhone(state.phone)}
          onChange={(e) => onPatch({ phone: e.target.value.replace(/\D/g, "").slice(0, 10), phoneError: false })}
        />
        {state.phoneError && <p className="err" data-testid="phone-error">Invalid phone number</p>}
      </div>
      <Continue onClick={onContinue} />
      <p className="legal">
        By clicking Continue, I agree to receive text messages from my health care provider. Message frequency may vary. Data rates may apply. Reply STOP to opt out.
      </p>
    </Frame>
  );
}

export function Otp({ state, subtitle, onBack, onPatch, onContinue, onWrong }) {
  return (
    <Frame screen="otp" subtitle={subtitle} onBack={onBack}>
      <PhoneMark />
      <h2 className="prompt center">What’s your verification code?</h2>
      <p className="sub center">
        Enter the code sent to {formatPhone(state.phone)}.{" "}
        <button type="button" className="inline-link" onClick={onWrong}>Wrong number?</button>
      </p>
      <div className="field">
        <label htmlFor="code">Verification Code</label>
        <input
          id="code"
          data-testid="code"
          className="code"
          inputMode="numeric"
          autoComplete="off"
          maxLength={4}
          placeholder="–  –  –  –"
          value={state.code}
          onChange={(e) => onPatch({ code: e.target.value.replace(/\D/g, "").slice(0, 4), codeError: false })}
        />
        <p className="demo-hint">Demo: enter any code</p>
        {state.codeError && <p className="err">Enter the 4-digit code</p>}
      </div>
      <p className="resend">
        Didn’t receive your code? Get another code <button type="button" className="inline-link">by text</button> or <button type="button" className="inline-link">by phone call</button>.
      </p>
      <Continue onClick={onContinue} />
    </Frame>
  );
}

const SEXES = ["Female", "Male", "Other"];

export function Patient({ state, subtitle, onBack, onPatch, onContinue }) {
  return (
    <Frame screen="patient" subtitle={subtitle} onBack={onBack}>
      <h2 className="prompt">Who is this visit for?</h2>
      <p className="sub">We use this so the provider knows who they are seeing.</p>
      <div className="name-row">
        <div className="field">
          <label htmlFor="first">First name</label>
          <input id="first" data-testid="first" autoComplete="off" value={state.first} onChange={(e) => onPatch({ first: e.target.value, patientError: "" })} />
        </div>
        <div className="field">
          <label htmlFor="last">Last name</label>
          <input id="last" data-testid="last" autoComplete="off" value={state.last} onChange={(e) => onPatch({ last: e.target.value, patientError: "" })} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="dob">Date of birth</label>
        <input
          id="dob"
          data-testid="dob"
          inputMode="numeric"
          autoComplete="off"
          placeholder="MM/DD/YYYY"
          value={state.dob}
          onChange={(e) => onPatch({ dob: formatDob(e.target.value), patientError: "" })}
        />
      </div>
      <p className="field-label">Sex</p>
      <div className="seg" role="radiogroup" aria-label="Sex">
        {SEXES.map((sex) => (
          <button type="button" key={sex} role="radio" aria-checked={state.sex === sex} className={state.sex === sex ? "on" : ""} onClick={() => onPatch({ sex })}>
            {sex}
          </button>
        ))}
      </div>
      {state.patientError && <p className="err">{state.patientError}</p>}
      <Continue onClick={onContinue} />
    </Frame>
  );
}

const PLANS = [
  ["self", "Self-pay", "Skip insurance"],
  ["aetna", "Aetna", "aetna.png"],
  ["cigna", "Cigna", "cigna.png"],
  ["anthem", "Anthem", "anthem.png"],
  ["uhc", "UnitedHealthcare", "uhc.png"],
];

export function Insurance({ state, subtitle, onBack, onPatch, onContinue }) {
  return (
    <Frame screen="insurance" subtitle={subtitle} onBack={onBack}>
      <h2 className="prompt">How would you like to pay?</h2>
      <p className="sub">You can skip this and self-pay. Nothing is billed in this demo.</p>
      <div className="plans" role="radiogroup" aria-label="Payment">
        {PLANS.map(([id, label, extra]) => (
          <button
            type="button"
            key={id}
            role="radio"
            aria-checked={state.coverage === id}
            className={state.coverage === id ? "plan on" : "plan"}
            onClick={() => onPatch({ coverage: id })}
          >
            <span className="radio" aria-hidden="true" />
            <span className="plan-copy">
              <strong>{label}</strong>
              {id === "self" && <small>{extra}</small>}
            </span>
            {id !== "self" && <img src={asset(`images/insurance/${extra}`)} alt="" />}
          </button>
        ))}
      </div>
      {state.coverage !== "self" && (
        <div className="field">
          <label htmlFor="member">Member ID</label>
          <input id="member" autoComplete="off" value={state.memberId} onChange={(e) => onPatch({ memberId: e.target.value })} />
        </div>
      )}
      <Continue onClick={onContinue} />
    </Frame>
  );
}

export function Review({ state, subtitle, onBack, onPatch, onContinue }) {
  const pay = state.coverage === "self"
    ? "Self-pay"
    : `${PLANS.find((p) => p[0] === state.coverage)?.[1] || "Insurance"} · ${state.memberId || "DEMO"}`;
  const rows = [
    ["Visit", state.visitType],
    ["When", subtitle],
    ["Reason", state.reason || "Not provided"],
    ["Patient", `${state.first} ${state.last}`],
    ["Date of birth", state.dob],
    ["Phone", formatPhone(state.phone)],
    ["Payment", pay],
  ];
  return (
    <Frame screen="review" subtitle={subtitle} onBack={onBack}>
      <h2 className="prompt">Review and confirm</h2>
      <p className="sub">Check the details, then confirm. This demo does not book the visit.</p>
      <dl className="summary">
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <label className="consent">
        <input
          type="checkbox"
          checked={state.consent}
          onChange={(e) => onPatch({ consent: e.target.checked, consentError: false })}
        />
        <span>I agree to a telehealth visit. I understand this booth demo does not book a real appointment, and nothing I enter is saved or sent.</span>
      </label>
      {state.consentError && <p className="err">Please confirm to continue</p>}
      <Continue onClick={onContinue}>Confirm booking</Continue>
    </Frame>
  );
}

export function Confirmed({ subtitle, visitType, onBack, onContinue }) {
  return (
    <Frame screen="confirmed" subtitle={subtitle} onBack={onBack}>
      <div className="big-check" aria-hidden="true">✓</div>
      <h2 className="prompt center">You’re booked</h2>
      <p className="confirm-type">{visitType}</p>
      <p className="confirm-when">{subtitle}</p>
      <p className="sub center">Dr. Artin Massihi, MD will see you by video.</p>
      <p className="legal center">Demo only. Nothing was scheduled, stored, or sent.</p>
      <Continue onClick={onContinue} />
    </Frame>
  );
}
