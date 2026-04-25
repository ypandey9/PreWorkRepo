export default function CallList({ calls, onDelete }) {
  return (
    <section className="card">
      <h2>Call History</h2>
      {calls.length === 0 ? (
        <p>No calls logged yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Caller</th>
              <th>Phone</th>
              <th>Direction</th>
              <th>Duration</th>
              <th>Status</th>
              <th>Time</th>
              <th>Notes</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {calls.map((call) => (
              <tr key={call.id}>
                <td>{call.callerName}</td>
                <td>{call.phoneNumber}</td>
                <td>{call.direction}</td>
                <td>{call.durationSeconds}s</td>
                <td>{call.status}</td>
                <td>{new Date(call.callTime).toLocaleString()}</td>
                <td>{call.notes}</td>
                <td>
                  <button onClick={() => onDelete(call.id)} className="danger">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
