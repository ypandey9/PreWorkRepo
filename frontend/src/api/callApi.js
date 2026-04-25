const BASE_URL = 'http://localhost:8080/api/calls';

export async function fetchCalls() {
  const response = await fetch(BASE_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch call logs.');
  }
  return response.json();
}

export async function createCall(callPayload) {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(callPayload),
  });

  if (!response.ok) {
    throw new Error('Failed to create call log.');
  }

  return response.json();
}

export async function deleteCall(callId) {
  const response = await fetch(`${BASE_URL}/${callId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to delete call log.');
  }
}
