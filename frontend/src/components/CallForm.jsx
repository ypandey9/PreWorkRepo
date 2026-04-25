import { useState } from 'react';

const initialForm = {
  callerName: '',
  phoneNumber: '',
  direction: 'INBOUND',
  durationSeconds: 0,
  status: 'COMPLETED',
  notes: '',
  callTime: new Date().toISOString().slice(0, 16),
};

export default function CallForm({ onSubmit }) {
  const [form, setForm] = useState(initialForm);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    await onSubmit({
      ...form,
      durationSeconds: Number(form.durationSeconds),
      callTime: new Date(form.callTime).toISOString(),
    });

    setForm(initialForm);
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2>Add Call</h2>
      <div className="grid">
        <input name="callerName" value={form.callerName} onChange={handleChange} placeholder="Caller Name" required />
        <input name="phoneNumber" value={form.phoneNumber} onChange={handleChange} placeholder="Phone Number" required />
        <select name="direction" value={form.direction} onChange={handleChange}>
          <option value="INBOUND">Inbound</option>
          <option value="OUTBOUND">Outbound</option>
        </select>
        <input
          name="durationSeconds"
          type="number"
          min="0"
          value={form.durationSeconds}
          onChange={handleChange}
          placeholder="Duration in seconds"
          required
        />
        <select name="status" value={form.status} onChange={handleChange}>
          <option value="COMPLETED">Completed</option>
          <option value="MISSED">Missed</option>
          <option value="VOICEMAIL">Voicemail</option>
        </select>
        <input name="callTime" type="datetime-local" value={form.callTime} onChange={handleChange} required />
      </div>
      <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Call notes" rows="3" required />
      <button type="submit">Save Call</button>
    </form>
  );
}
