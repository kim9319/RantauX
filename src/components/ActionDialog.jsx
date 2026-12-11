import { useEffect, useRef, useState } from 'react';
import { X, WarningCircle, CheckCircle } from '@phosphor-icons/react';

const CONFIGS = {
  tickets: {
    title: 'Get Festival Rantau 2027 tickets',
    intro:
      'Demo pass reservation for Sat 12 – Sun 13 June 2027 at Riverside Fields, London (fictional venue). No payment or personal data is stored.',
    submitLabel: 'Reserve demo pass',
    extraLabel: 'Ticket tier',
    extraType: 'select',
    options: [
      'Early bird (until 31 Mar 2027) — £8',
      'Standard day pass — £12',
      'Family pass (2 adults + 3 kids) — £30',
      'Under 12s — Free',
    ],
    successTitle: 'Demo pass reserved',
    successBody:
      'Your mock reservation for Festival Rantau 2027 is confirmed. Demo content only — no personal details were sent or stored.',
  },
  join: {
    title: "Join Rantau UK — it's free",
    intro:
      'Demo membership sign-up across our 7 regional chapters. No personal data is transmitted or stored.',
    submitLabel: 'Complete demo sign-up',
    extraLabel: 'Your UK chapter',
    extraType: 'select',
    options: [
      'London & South East',
      'Midlands',
      'North West',
      'Yorkshire & North East',
      'Scotland',
      'Wales',
      'South West',
    ],
    successTitle: 'Demo membership confirmed',
    successBody:
      'Selamat datang to Rantau UK (demo). This preview does not store any form submissions.',
  },
  volunteer: {
    title: 'Volunteer with Rantau UK',
    intro:
      'Register demo interest for Festival Rantau 2027, Arrival Buddy mentoring, or the volunteer helpline rota. No personal data is stored.',
    submitLabel: 'Send demo interest',
    extraLabel: 'Area of interest',
    extraType: 'select',
    options: [
      'Festival Rantau 2027 crew (120 volunteers)',
      'Arrival Buddy scheme mentor',
      'Welfare helpline & support desk',
      'Affiliate your association',
      'Partner with us',
    ],
    successTitle: 'Demo volunteer interest noted',
    successBody:
      'Gotong-royong keeps Rantau UK going. Demo content only — nothing was transmitted or saved.',
  },
  stalls: {
    title: 'Apply for a Jalan Makan or craft stall',
    intro:
      'Demo enquiry for one of the 60 food and craft stalls at Festival Rantau 2027. No data is transmitted or stored.',
    submitLabel: 'Submit demo enquiry',
    extraLabel: 'Malaysian state or specialty',
    extraType: 'text',
    placeholder: 'e.g. Laksa Sarawak, Satay Kajang, Kuih-muih',
    successTitle: 'Demo stall enquiry received',
    successBody:
      'Your mock stall enquiry is complete. Demo content only — no submission was stored.',
  },
};

export default function ActionDialog({ modalState, onClose }) {
  const dialogRef = useRef(null);
  const formRef = useRef(null);
  const doneBtnRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);
  const [extraValue, setExtraValue] = useState('');
  const [liveMsg, setLiveMsg] = useState('');

  const cfg = CONFIGS[modalState.mode] || CONFIGS.tickets;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (modalState.open) {
      setSubmitted(false);
      setLiveMsg('');
      formRef.current?.reset();
      formRef.current?.querySelectorAll('input, select').forEach((el) => {
        el.classList.remove('user-invalid-fallback');
        el.setAttribute('aria-invalid', 'false');
      });

      if (cfg.extraType === 'select') {
        const match = cfg.options.find((o) =>
          modalState.preset ? o.toLowerCase().includes(modalState.preset.toLowerCase()) : false
        );
        setExtraValue(match || cfg.options[0]);
      } else {
        setExtraValue('');
      }

      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [modalState.open, modalState.mode, modalState.preset, cfg.extraType, cfg.options]);

  // Progressive enhancement light-dismiss fallback if closedby="any" isn't supported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return undefined;

    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    const onDown = (e) => {
      pressedOutside = outside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && outside(e)) dialog.close();
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const syncControlAria = (el, announce = false) => {
    if (!el?.checkValidity) return;
    const invalid = !el.validity.valid;
    const hasInteracted = el.matches(':user-invalid') || el.classList.contains('user-invalid-fallback');
    const showInvalid = invalid && hasInteracted;
    el.setAttribute('aria-invalid', showInvalid ? 'true' : 'false');
    const errorId = el.dataset.error;
    if (errorId) {
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (showInvalid) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    }
    if (announce && showInvalid && errorId) {
      const errNode = document.getElementById(errorId);
      if (errNode) setLiveMsg(errNode.textContent || '');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    if (!form.checkValidity()) {
      form.querySelectorAll('input, select').forEach((el) => {
        if (!el.validity.valid) {
          el.classList.add('user-invalid-fallback');
          syncControlAria(el, false);
        }
      });
      const firstInvalid = form.querySelector(':invalid');
      firstInvalid?.focus();
      return;
    }

    setSubmitted(true);
    setLiveMsg(cfg.successTitle);
    setTimeout(() => doneBtnRef.current?.focus(), 20);
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="action-dialog-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      className="m-auto w-[min(92vw,520px)] max-h-[90dvh] rounded-[8px] border border-navy/20 bg-paper text-navy p-6 sm:p-8 shadow-2xl"
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <h1 id="action-dialog-title" className="font-display font-bold text-2xl text-navy">
          {cfg.title}
        </h1>
        <form method="dialog">
          <button
            type="submit"
            aria-label="Close dialog"
            className="w-8 h-8 rounded-[6px] border border-navy/20 flex items-center justify-center hover:bg-navy hover:text-paper transition-colors cursor-pointer"
          >
            <X size={16} weight="bold" aria-hidden="true" />
          </button>
        </form>
      </div>

      <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[4px] bg-yellow text-navy text-xs font-bold mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-red" aria-hidden="true" />
        <span>Demo content — fictional organisation · No data saved</span>
      </div>

      {!submitted && (
        <p className="text-sm text-navy/75 mb-5 leading-relaxed">{cfg.intro}</p>
      )}

      <div className="visually-hidden" aria-live="polite">
        {liveMsg}
      </div>

      <form
        ref={formRef}
        hidden={submitted}
        noValidate
        onSubmit={handleSubmit}
        onBlur={(e) => {
          if (!CSS.supports('selector(:user-invalid)') && e.target.checkValidity) {
            e.target.classList.toggle('user-invalid-fallback', !e.target.validity.valid);
          }
          syncControlAria(e.target, true);
        }}
        onInput={(e) => {
          if (e.target.classList?.contains('user-invalid-fallback') && e.target.validity.valid) {
            e.target.classList.remove('user-invalid-fallback');
          }
          syncControlAria(e.target, false);
        }}
        className="space-y-4"
      >
        <div className="field flex flex-col gap-1">
          <label htmlFor="dialog-full-name" className="text-sm font-bold text-navy">
            Full name
          </label>
          <input
            id="dialog-full-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            autoFocus
            placeholder="e.g. Aina Sofea"
            data-error="dialog-name-err"
            className="px-3.5 py-2.5 rounded-[6px] border border-navy/25 bg-white text-navy text-sm"
          />
          <div id="dialog-name-err" className="error-msg hidden items-center gap-1.5 text-xs font-semibold text-red mt-1">
            <WarningCircle size={14} weight="fill" aria-hidden="true" />
            <span>Error: Please enter a sample name to continue.</span>
          </div>
        </div>

        <div className="field flex flex-col gap-1">
          <label htmlFor="dialog-email" className="text-sm font-bold text-navy">
            Email address
          </label>
          <span id="dialog-email-hint" className="text-xs text-navy/65">
            Format: you@example.com (demo only, not transmitted)
          </span>
          <input
            id="dialog-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="aina@example.com"
            aria-describedby="dialog-email-hint"
            data-error="dialog-email-err"
            className="px-3.5 py-2.5 rounded-[6px] border border-navy/25 bg-white text-navy text-sm"
          />
          <div id="dialog-email-err" className="error-msg hidden items-center gap-1.5 text-xs font-semibold text-red mt-1">
            <WarningCircle size={14} weight="fill" aria-hidden="true" />
            <span>Error: Enter an email address in the format you@example.com.</span>
          </div>
        </div>

        <div className="field flex flex-col gap-1">
          <label htmlFor="dialog-extra" className="text-sm font-bold text-navy">
            {cfg.extraLabel}
          </label>
          {cfg.extraType === 'select' ? (
            <select
              id="dialog-extra"
              name="extra"
              required
              value={extraValue}
              onChange={(e) => setExtraValue(e.target.value)}
              data-error="dialog-extra-err"
              className="px-3.5 py-2.5 rounded-[6px] border border-navy/25 bg-white text-navy text-sm"
            >
              {cfg.options.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          ) : (
            <input
              id="dialog-extra"
              name="extra"
              type="text"
              required
              value={extraValue}
              onChange={(e) => setExtraValue(e.target.value)}
              placeholder={cfg.placeholder}
              data-error="dialog-extra-err"
              className="px-3.5 py-2.5 rounded-[6px] border border-navy/25 bg-white text-navy text-sm"
            />
          )}
          <div id="dialog-extra-err" className="error-msg hidden items-center gap-1.5 text-xs font-semibold text-red mt-1">
            <WarningCircle size={14} weight="fill" aria-hidden="true" />
            <span>Error: Please complete this field.</span>
          </div>
        </div>

        <div className="pt-2 flex justify-end gap-2">
          <button
            type="submit"
            className="btn-tactile-navy px-5 py-2.5 rounded-[6px] bg-navy text-yellow font-bold text-sm hover:bg-navy/95 cursor-pointer"
          >
            {cfg.submitLabel}
          </button>
        </div>
      </form>

      <div
        hidden={!submitted}
        className="border border-navy/20 bg-white p-5 rounded-[6px] space-y-3"
      >
        <div className="flex items-center gap-2 text-navy font-display font-bold text-xl">
          <CheckCircle size={22} weight="fill" className="text-red shrink-0" aria-hidden="true" />
          <h2>{cfg.successTitle}</h2>
        </div>
        <p className="text-sm text-navy/80 leading-relaxed">{cfg.successBody}</p>
        <form method="dialog" className="pt-1">
          <button
            ref={doneBtnRef}
            type="submit"
            className="btn-tactile-outline-light px-4 py-2 rounded-[6px] border border-navy/25 text-navy text-sm font-bold hover:bg-navy hover:text-paper cursor-pointer"
          >
            Close
          </button>
        </form>
      </div>
    </dialog>
  );
}
