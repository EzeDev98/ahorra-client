// The waiting screen shown when an action has waited a full minute for the servers to wake up.
import { useEffect, useState } from 'react';
import Modal from '@shared/components/ui/Modal.jsx';
import Button from '@shared/components/ui/Button.jsx';
import { apiStatus, useApiStatus } from '@core/http/serverStatus.js';
import { isInstallRequired } from '@core/pwa/installGuard.js';
import { APP_SERVER_LABEL, SERVICE_LABELS, STATUS_LABELS, WAKE } from './wakeContent.js';
import './WakeOverlay.css';

const RING_RADIUS = 54;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;
const TICK_MS = 250;

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}

export default function WakeOverlay() {
  const { gateOpen, status, startedAt, maxWaitMs, services } = useApiStatus();
  const [now, setNow] = useState(() => Date.now());
  const open = gateOpen && !isInstallRequired();

  useEffect(() => {
    if (!open) return undefined;
    const timer = setInterval(() => setNow(Date.now()), TICK_MS);
    return () => clearInterval(timer);
  }, [open]);

  const failed = status === 'failed';
  const slow = status === 'slow';
  const elapsedSeconds = Math.max(0, Math.floor((now - startedAt) / 1000));
  const remainingMs = Math.max(0, maxWaitMs - (now - startedAt));
  const remainingSeconds = Math.ceil(remainingMs / 1000);
  const progress = remainingMs / maxWaitMs;

  // The app's own server is reachable once it has answered with its list of services.
  const rows = [
    { key: 'app', label: APP_SERVER_LABEL, up: services !== null },
    ...Object.entries(SERVICE_LABELS)
      .filter(([key]) => services && key in services)
      .map(([key, label]) => ({ key, label, up: services[key] === 'UP' })),
  ].map((row) => ({ ...row, status: row.up ? 'ready' : failed ? 'failed' : 'waking' }));

  return (
    <Modal
      open={open}
      dismissible={false}
      title={slow || failed ? WAKE.slowTitle : WAKE.title}
      footer={
        <>
          <Button variant="ghost" onClick={() => apiStatus.cancelGate()}>
            {WAKE.cancel}
          </Button>
          {failed && <Button onClick={() => apiStatus.retry()}>{WAKE.retry}</Button>}
        </>
      }
    >
      <div className="wake-overlay">
        <div className="wake-overlay__ring" aria-hidden="true">
          <svg viewBox="0 0 120 120">
            <circle className="wake-overlay__track" cx="60" cy="60" r={RING_RADIUS} />
            <circle
              className="wake-overlay__progress"
              cx="60"
              cy="60"
              r={RING_RADIUS}
              strokeDasharray={RING_LENGTH}
              strokeDashoffset={RING_LENGTH * (1 - progress)}
            />
          </svg>
          <span className="wake-overlay__time">{formatTime(slow || failed ? elapsedSeconds : remainingSeconds)}</span>
        </div>
        <p className="wake-overlay__text">{failed ? WAKE.failed : slow ? WAKE.slow : WAKE.waiting}</p>
        <ul className="wake-overlay__servers">
          {rows.map((row) => (
            <li key={row.key} data-status={row.status}>
              <span className="wake-overlay__dot" aria-hidden="true" />
              {row.label}: {STATUS_LABELS[row.status]}
            </li>
          ))}
        </ul>
      </div>
    </Modal>
  );
}
