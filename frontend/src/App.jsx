import { useEffect, useState } from 'react';
import CallForm from './components/CallForm';
import CallList from './components/CallList';
import { createCall, deleteCall, fetchCalls } from './api/callApi';

export default function App() {
  const [calls, setCalls] = useState([]);
  const [error, setError] = useState('');

  async function loadCalls() {
    try {
      const data = await fetchCalls();
      setCalls(data);
      setError('');
    } catch (loadError) {
      setError(loadError.message);
    }
  }

  useEffect(() => {
    loadCalls();
  }, []);

  async function handleCreateCall(callPayload) {
    try {
      await createCall(callPayload);
      await loadCalls();
    } catch (createError) {
      setError(createError.message);
    }
  }

  async function handleDeleteCall(callId) {
    try {
      await deleteCall(callId);
      await loadCalls();
    } catch (deleteError) {
      setError(deleteError.message);
    }
  }

  return (
    <main className="container">
      <h1>Call Logging System</h1>
      {error ? <p className="error">{error}</p> : null}
      <CallForm onSubmit={handleCreateCall} />
      <CallList calls={calls} onDelete={handleDeleteCall} />
    </main>
  );
}
