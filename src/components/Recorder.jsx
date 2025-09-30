import React, { useState, useRef, useEffect } from 'react';
import { openDB } from 'idb';
import './Recorder.css'; 

async function getDB() {
  return openDB('voice-notes-db', 1, {
    upgrade(db) {
      db.createObjectStore('notes', { keyPath: 'id', autoIncrement: true });
    },
  });
}

export default function Recorder() {
  const [recording, setRecording] = useState(false);
  const [notes, setNotes] = useState([]);
  const mediaRef = useRef(null);
  const chunksRef = useRef([]);

  useEffect(() => { loadNotes(); }, []);

  async function loadNotes() {
    const db = await getDB();
    const all = await db.getAll('notes');
    setNotes(all);
  }

  async function start() {
    if (!navigator.mediaDevices?.getUserMedia) return alert('Micrófono no soportado');
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mr = new MediaRecorder(stream);
    mediaRef.current = mr;
    chunksRef.current = [];
    mr.ondataavailable = e => chunksRef.current.push(e.data);
    mr.onstop = async () => {
      const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
      const db = await getDB();
      const id = await db.add('notes', { blob, created: new Date().toISOString(), synced: false });
      setNotes(prev => [{ id, blob, created: new Date().toISOString(), synced: false }, ...prev]);

      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('Nota guardada', { body: 'Tu nota fue almacenada localmente.' });
      }

      trySync();
    };
    mr.start();
    setRecording(true);
  }

  function stop() {
    mediaRef.current?.stop();
    setRecording(false);
  }

  async function trySync() {
    if (!navigator.onLine) return;
    const db = await getDB();
    const unsynced = await db.getAll('notes'); // simple
    for (const n of unsynced) {
      if (n.synced) continue;
      try {
        const form = new FormData();
        form.append('file', n.blob, 'note.webm');
        form.append('created', n.created);
        const res = await fetch('/api/notes', { method: 'POST', body: form });
        if (res.ok) {
          n.synced = true;
          await db.put('notes', n);
        }
      } catch (e) {
        console.warn('sync failed', e);
      }
    }
  }

  return (
    <div className="recorder-wrapper">
      <div className="recorder-container">
        <button className={`record-btn ${recording ? 'stop' : ''}`} onClick={recording ? stop : start}>
          {recording ? '⏹ Detener' : '🎤 Grabar'}
        </button>
      </div>

      <section className="notes-section">
        <h3>Notas</h3>
        {notes.length === 0 && <p className="empty-msg">No hay notas aún</p>}
        <ul className="notes-list">
          {notes.map(note => (
            <li key={note.id} className="note-card">
              <small className="note-date">{new Date(note.created).toLocaleString()}</small>
              <audio controls src={URL.createObjectURL(note.blob)} className="note-audio" />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
