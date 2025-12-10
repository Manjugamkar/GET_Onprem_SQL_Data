import * as React from 'react';
import { ISqlDataViewerProps } from './ISqlDataViewerProps';

const FLOW_URL = "https://default37bd2f92bcb04297a97d6829e9366b.69.environment.api.powerplatform.com:443/powerautomate/automations/direct/workflows/35ebf18087b74d50914cb0931d7f4e70/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=6AjCts1TPcLZA0BdRvl8XkVM814cwf0LkzAVUAUNIXo"; // <-- REPLACE with your Power Automate HTTP POST URL

const SqlDataViewer: React.FC<ISqlDataViewerProps> = (props) => {
  const [data, setData] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const resp = await fetch(FLOW_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tableName: 'Account_Contact_Role__c',
          fieldName: 'Status',
          mostRecentOnly: false,
          startDate: '2025-01-01',
          endDate: '2025-11-01',
          dateFormat: 'yyyy-MM-dd',
          ids: '123,124'
        })
      });

      if (!resp.ok) {
        const txt = await resp.text();
        throw new Error(`HTTP ${resp.status}: ${txt}`);
      }

      const json = await resp.json();
      // normalize to array
      const arr = Array.isArray(json) ? json : (json.value ?? json);
      setData(Array.isArray(arr) ? arr : []);
    } catch (e: any) {
      setError(e?.message ?? String(e));
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 12, fontFamily: 'Segoe UI, Arial' }}>
       <h3>SQL Data Viewer</h3>
      <div style={{ marginBottom: 8 }}>
        <strong>User:</strong> {props.userDisplayName || 'Unknown'}
      </div>

      <div style={{ marginBottom: 8 }}>
        <button onClick={fetchData} disabled={loading} style={{ padding: '6px 12px' }}>
          {loading ? 'Loading...' : 'Fetch SQL Data'}
        </button>
      </div>

      {error && <div style={{ color: 'red', marginBottom: 8 }}>Error: {error}</div>}

      {data.length === 0 && !loading && !error && (
        <div>No data loaded. Click "Fetch SQL Data".</div>
      )}

      {data.length > 0 && (
        <div style={{ overflowX: 'auto', marginTop: 12 }}>
          <table style={{ borderCollapse: 'collapse', width: '100%' }}>
            <thead>
              <tr>
                {Object.keys(data[0]).map((k) => (
                  <th key={k} style={{ border: '1px solid #ddd', padding: 8, textAlign: 'left', background: '#f4f4f4' }}>{k}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row: any, i: number) => (
                <tr key={i}>
                  {Object.keys(row).map((k) => (
                    <td key={k} style={{ border: '1px solid #eee', padding: 8 }}>{String(row[k] ?? '')}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default SqlDataViewer;
