// The fixed obligations form, which works on a draft and saves it on continue.
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useNavigate } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';
import { Plus } from 'lucide-react';
import { ApiError } from '@core/http/httpClient.js';
import { queryKeys } from '@core/data/queryKeys.js';
import { flip, run } from '@core/motion/motion.js';
import { obligationsApi } from '@features/setup/api/obligationsApi.js';
import { SETUP_STEP_COUNT } from '@features/setup/setupSteps.js';
import FormScreen from '@shared/components/layout/FormScreen.jsx';
import StepIndicator from '@shared/components/layout/StepIndicator.jsx';
import Button from '@shared/components/ui/Button.jsx';
import FormError from '@shared/components/ui/FormError.jsx';
import './obligations.css';
import ObligationRow from './ObligationRow.jsx';
import { GENERIC_ERROR, LABELS, OBLIGATIONS, OBLIGATIONS_SETTINGS, OTHER_LABEL } from './obligationsContent.js';
import { SUGGESTIONS, newRow, rowsFromObligations, validateRows } from './obligationsRules.js';
import { syncObligations } from './obligationsSync.js';

const SLIDE_PX = 16;

export default function ObligationsForm({ initial, backTo, nextTo, inSettings = false }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const suggestionsId = useId();
  const [rows, setRows] = useState(() => rowsFromObligations(initial));
  const [removedIds, setRemovedIds] = useState([]);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [focusTick, setFocusTick] = useState(0);

  const stage = useRef(null);
  const list = useRef(null);
  const justAdded = useRef(null);
  const leaving = useRef(new Set());

  useLayoutEffect(() => {
    const key = justAdded.current;
    if (!key) return;
    justAdded.current = null;
    const item = list.current?.querySelector(`[data-key="${key}"]`);
    if (!item) return;
    run(item, [{ opacity: 0, transform: `translateY(${-SLIDE_PX}px)` }, { opacity: 1, transform: 'none' }]);
    item.querySelector('input:not([type="radio"])')?.focus();
  }, [rows]);

  useEffect(() => {
    if (focusTick) stage.current?.querySelector('[aria-invalid="true"]')?.focus();
  }, [focusTick]);

  const addRow = (name) => {
    if (busy) return;
    const row = newRow(name);
    justAdded.current = row.key;
    setRows((current) => [...current, row]);
  };

  const changeRow = (key, patch) => {
    setRows((current) => current.map((row) => (row.key === key ? { ...row, ...patch } : row)));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current[key] };
      Object.keys(patch).forEach((field) => delete next[field]);
      return { ...current, [key]: next };
    });
    setFormError(null);
  };

  const removeRow = async (row, item) => {
    if (busy || leaving.current.has(row.key)) return;
    leaving.current.add(row.key);
    await run(item, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.97)' }], {
      duration: 'fast',
      ease: 'standard',
      fill: 'forwards',
    });
    flip(list.current, () =>
      flushSync(() => {
        setRows((current) => current.filter((entry) => entry.key !== row.key));
        if (row.id) setRemovedIds((current) => [...current, row.id]);
      }),
    );
    leaving.current.delete(row.key);
  };

  const submit = async () => {
    if (busy) return;
    const found = validateRows(rows);
    if (Object.keys(found).length) {
      setErrors(found);
      setFocusTick((tick) => tick + 1);
      return;
    }

    setErrors({});
    setFormError(null);
    setBusy(true);
    try {
      const saved = await syncObligations({
        rows,
        removedIds,
        api: obligationsApi,
        onRemoved: (id) => setRemovedIds((current) => current.filter((entry) => entry !== id)),
        onSaved: (key, patch) => setRows((current) => current.map((row) => (row.key === key ? { ...row, ...patch } : row))),
      });
      queryClient.setQueryData(queryKeys.obligations.list(), saved);
      navigate(nextTo);
    } catch (error) {
      setFormError(error instanceof ApiError ? error.message : GENERIC_ERROR);
      setBusy(false);
    }
  };

  const available = SUGGESTIONS.filter((name) => !rows.some((row) => row.preset && row.name === name));
  const nothing = rows.length === 0 && removedIds.length === 0;
  const copy = inSettings ? OBLIGATIONS_SETTINGS : OBLIGATIONS;
  let submitLabel = 'Continue';
  if (inSettings) submitLabel = 'Save';
  else if (nothing) submitLabel = 'Skip for now';

  return (
    <div ref={stage}>
      <FormScreen
        title={copy.title}
        description={copy.description}
        step={inSettings ? null : <StepIndicator current={2} total={SETUP_STEP_COUNT} />}
        onBack={() => navigate(backTo)}
        onSubmit={submit}
        footer={
          <>
            <FormError>{formError}</FormError>
            <Button type="submit" block busy={busy}>
              {submitLabel}
            </Button>
          </>
        }
      >
        <div className="obligations__section">
          <p id={suggestionsId} className="obligations__label">
            {LABELS.suggestions}
          </p>
          <div role="group" aria-labelledby={suggestionsId} className="obligations__chips">
            {available.map((name) => (
              <Button key={name} variant="secondary" className="obligations__chip" disabled={busy} onClick={() => addRow(name)}>
                <Plus aria-hidden="true" focusable="false" />
                {name}
              </Button>
            ))}
            <Button variant="secondary" className="obligations__chip" disabled={busy} onClick={() => addRow('')}>
              <Plus aria-hidden="true" focusable="false" />
              {OTHER_LABEL}
            </Button>
          </div>
        </div>

        {rows.length > 0 && (
          <div className="obligations__section">
            <p className="obligations__label">{LABELS.list}</p>
            <ul ref={list} className="obligations__list">
              {rows.map((row) => (
                <ObligationRow
                  key={row.key}
                  row={row}
                  errors={errors[row.key]}
                  disabled={busy}
                  onChange={changeRow}
                  onRemove={removeRow}
                />
              ))}
            </ul>
          </div>
        )}
      </FormScreen>
    </div>
  );
}
