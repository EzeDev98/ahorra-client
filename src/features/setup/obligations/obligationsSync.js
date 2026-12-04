// Brings the server's obligations in line with the form: removes, creates and updates.
import { snapshot, toBody, toObligation } from './obligationsRules.js';

export async function syncObligations({ rows, removedIds, api, onRemoved, onSaved }) {
  for (const id of removedIds) {
    await api.remove(id);
    onRemoved(id);
  }

  const result = [];
  for (const row of rows) {
    if (!row.id) {
      const created = await api.create(toBody(row));
      onSaved(row.key, { id: created.id, saved: snapshot(row) });
      result.push(created);
    } else if (row.saved !== snapshot(row)) {
      const updated = await api.update(row.id, { ...toBody(row), active: row.active });
      onSaved(row.key, { saved: snapshot(row) });
      result.push(updated);
    } else {
      result.push(toObligation(row));
    }
  }
  return result;
}
