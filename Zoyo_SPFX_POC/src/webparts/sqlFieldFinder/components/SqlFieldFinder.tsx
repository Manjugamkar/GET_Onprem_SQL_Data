// import * as React from 'react';
// import { useEffect, useState } from 'react';
// import { ISqlFieldFinderProps } from './ISqlFieldFinderProps';
// import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
// import styles from './SqlFieldFinder.module.scss';

// interface IFieldChange {
//   id: number;
//   status: string;
//   startDate?: string;
//   endDate?: string;
//   isMostRecent?: boolean;
//   dateFormat?: string;
// }

// // ✅ Update to your backend API URL
// const API_BASE_URL = 'https://localhost:7002';

// const AVAILABLE_TABLES = ['Account_Contact_Role__c'];

// const FIELD_METADATA: Record<string, string[]> = {
//   Account_Contact_Role__c: ['Status'],
// };

// const DATE_FORMATS = ['yyyy-MM-dd', 'MM/dd/yyyy', 'dd/MM/yyyy'];

// const SqlFieldFinder: React.FC<ISqlFieldFinderProps> = (props): JSX.Element => {
//   const [tableName, setTableName] = useState(AVAILABLE_TABLES[0]);
//   const [fieldName, setFieldName] = useState(FIELD_METADATA[AVAILABLE_TABLES[0]][0]);
//   const [startDate, setStartDate] = useState('');
//   const [endDate, setEndDate] = useState('');
//   const [dateFormat, setDateFormat] = useState(DATE_FORMATS[0]);
//   const [mostRecentOnly, setMostRecentOnly] = useState(false);
//   const [ids, setIds] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const [results, setResults] = useState<IFieldChange[]>([]);
//   const [fields, setFields] = useState<string[]>(FIELD_METADATA[tableName] ?? []);

//   // 🔁 Update field options when table changes
//   useEffect(() => {
//     const newFields = FIELD_METADATA[tableName] ?? [];
//     setFields(newFields);
//     setFieldName(newFields[0] ?? '');
//   }, [tableName]);

//   const buildQueryString = (): string => {
//     const params = new URLSearchParams();
//     params.append('tableName', tableName);
//     params.append('fieldName', fieldName);
//     if (startDate) params.append('startDate', startDate);
//     if (endDate) params.append('endDate', endDate);
//     if (mostRecentOnly) params.append('mostRecentOnly', 'true');
//     if (dateFormat) params.append('dateFormat', dateFormat);
//     if (ids) params.append('ids', ids);
//     return params.toString();
//   };

//   const onSearch = async (): Promise<void> => {
//     setLoading(true);
//     setError(null);
//     setResults([]);

//     try {
//       const query = buildQueryString();
//       const url = `${API_BASE_URL}/api/FieldChange/search?${query}`;
      
//       console.log('GET:', url);

//       const response: SPHttpClientResponse = await props.context.spHttpClient.get(
//         url,
//         SPHttpClient.configurations.v1,
//         {
//           headers: {
//             Accept: 'application/json'
//           }
//         }
//       );

//       if (response.ok) {
//         const data: IFieldChange[] = await response.json();
//         setResults(Array.isArray(data) ? data : []);
//       } else {
//         const text = await response.text();
//         setError(`Error ${response.status}: ${text}`);
//       }
//     } catch (err) {
//       console.error('Error fetching:', err);
//       setError('Failed to fetch data. Ensure API is running and CORS is configured.');
//     } finally {
//       setLoading(false);
//     }
//   };


//Python URL

import * as React from 'react';
import { useEffect, useState } from 'react';
import { ISqlFieldFinderProps } from './ISqlFieldFinderProps';
import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
import styles from './SqlFieldFinder.module.scss';

interface IFieldChange {
  id: number;
  status: string;
  startDate?: string;
  endDate?: string;
  isMostRecent?: boolean;
  dateFormat?: string;
}

// ✅ Updated Backend API URL
const API_URL = "http://127.0.0.1:8000/api/fieldchange/search";

const AVAILABLE_TABLES = ['Account_Contact_Role__c'];

const FIELD_METADATA: Record<string, string[]> = {
  Account_Contact_Role__c: ['Status'],
};

const DATE_FORMATS = ['yyyy-MM-dd', 'MM/dd/yyyy', 'dd/MM/yyyy'];

const SqlFieldFinder: React.FC<ISqlFieldFinderProps> = (props): JSX.Element => {
  const [tableName, setTableName] = useState(AVAILABLE_TABLES[0]);
  const [fieldName, setFieldName] = useState(FIELD_METADATA[AVAILABLE_TABLES[0]][0]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [dateFormat, setDateFormat] = useState(DATE_FORMATS[0]);
  const [mostRecentOnly, setMostRecentOnly] = useState(false);
  const [ids, setIds] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<IFieldChange[]>([]);
  const [fields, setFields] = useState<string[]>(FIELD_METADATA[tableName] ?? []);

  // Update fields dynamically
  useEffect(() => {
    const newFields = FIELD_METADATA[tableName] ?? [];
    setFields(newFields);
    setFieldName(newFields[0] ?? '');
  }, [tableName]);

  const buildQueryString = (): string => {
    const params = new URLSearchParams();
    params.append('tableName', tableName);
    params.append('fieldName', fieldName);
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    if (mostRecentOnly) params.append('mostRecentOnly', 'true');
    if (dateFormat) params.append('dateFormat', dateFormat);
    if (ids) params.append('ids', ids);
    return params.toString();
  };

  const onSearch = async (): Promise<void> => {
    setLoading(true);
    setError(null);
    setResults([]);

    try {
      const query = buildQueryString();
      const url = `${API_URL}?${query}`;
      console.log("GET:", url);

      const response: SPHttpClientResponse = await props.context.spHttpClient.get(
        url,
        SPHttpClient.configurations.v1,
        {
          headers: { Accept: "application/json" }
        }
      );

      if (response.ok) {
        const data: IFieldChange[] = await response.json();
        setResults(Array.isArray(data) ? data : []);
      } else {
        const text = await response.text();
        setError(`Error ${response.status}: ${text}`);
      }
    } catch (err) {
      console.error("Error fetching:", err);
      setError("Failed to fetch data. Ensure API is running and CORS is allowed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={styles.container}>
      <h3 className={styles.title}>Field Change Finder</h3>

      <div className={styles.form}>
        <div className={styles.row}>
          <label className={styles.label}>Select a Table:</label>
          <select
            className={styles.select}
            value={tableName}
            onChange={(e) => setTableName(e.target.value)}
          >
            {AVAILABLE_TABLES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <label className={styles.rightLabel}>Start Date:</label>
          <input
            className={styles.date}
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>

        <div className={styles.row}>
          <label className={styles.label}>Select a Field:</label>
          <select
            className={styles.select}
            value={fieldName}
            onChange={(e) => setFieldName(e.target.value)}
          >
            {fields.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>

          <label className={styles.rightLabel}>End Date:</label>
          <input
            className={styles.date}
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>

        <div className={styles.row}>
          <label className={styles.label}>
            <input
              type="checkbox"
              checked={mostRecentOnly}
              onChange={(e) => setMostRecentOnly(e.target.checked)}
            />
            <span style={{ marginLeft: 8 }}>Most Recent Only</span>
          </label>

          <label className={styles.rightLabel}>Date Format:</label>
          <select
            className={styles.select}
            value={dateFormat}
            onChange={(e) => setDateFormat(e.target.value)}
          >
            {DATE_FORMATS.map((fmt) => (
              <option key={fmt} value={fmt}>
                {fmt}
              </option>
            ))}
          </select>
        </div>

        <div className={`${styles.row} ${styles.idsRow}`} style={{ alignItems: 'flex-start' }}>
          <label className={styles.label}>IDs to search for:</label>
          <input
            className={styles.field}
            type="text"
            value={ids}
            onChange={(e) => setIds(e.target.value)}
            placeholder="1,2,3"
          />
        </div>

        <div style={{ marginTop: 12 }}>
          <button className={styles.searchBtn} onClick={onSearch} disabled={loading}>
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        {error && <div className={styles.error}>{error}</div>}
        {!loading && !error && results.length === 0 && (
          <div className={styles.noData}>No results. Click Search to fetch data.</div>
        )}
        {results.length > 0 && (
          <div className={styles.results}>
            <table>
              <thead>
                <tr>
                  {Object.keys(results[0]).map((k) => (
                    <th key={k}>{k}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {results.map((row, i) => (
                  <tr key={i}>
                    {Object.entries(row).map(([key, value]) => (
                      <td key={key}>{String(value ?? '')}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

export default SqlFieldFinder;
