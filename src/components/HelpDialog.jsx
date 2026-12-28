import React, { useEffect, useRef, useState } from 'react';
import { INSTAGRAM_URL } from '../constants';

export default function HelpDialog({ open, onClose }) {
  const ref = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open && !ref.current.open) {
      setCopied(false);
      ref.current.showModal();
    } else if (!open) {
      ref.current.close();
    }
  }, [open]);

  const copyInvite = async () => {
    try {
      await navigator.clipboard.writeText(
        `Join me on LarpTalk. Draw a random topic and speak for 60 seconds without hesitating: ${window.location.origin}`
      );
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="help-title"
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
    >
      <div className="dialog-body">
        <h2 id="help-title">Talk before you feel ready</h2>
        <p>Flick the star, or press Space, to draw a topic. Press T to start the clock and speak out loud until the light runs out.</p>
        <p>Stuck? Say what it is, why it matters, then what to do about it. Deep thinker gives you 30 seconds to plan those three parts first.</p>
        <p>
          Nothing you say is recorded or stored. Got an idea?{' '}
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Message @sumit_prajapati_3</a>.
        </p>
        <div className="dialog-actions">
          <button className="go" onClick={onClose}>Got it</button>
          <button className="quiet" onClick={copyInvite}>{copied ? 'Invite copied' : 'Copy invite for a friend'}</button>
        </div>
      </div>
    </dialog>
  );
}
