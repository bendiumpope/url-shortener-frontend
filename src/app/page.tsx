'use client';

import { useState } from 'react';
import styles from './page.module.css';
import axios from 'axios';

export default function Home() {
  const [longUrl, setLongUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setShortUrl('');

    try {
      const res = await axios.post('http://localhost:3000/url', { longUrl });

      const shortCode = res.data;
      console.log('shortCode', shortCode);
      setShortUrl(`http://localhost:3000/${shortCode}`);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred');
      }
    }
  };

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>URL Shortener</h1>
        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            type="url"
            value={longUrl}
            onChange={(e) => setLongUrl(e.target.value)}
            placeholder="Enter a long URL"
            required
            className={styles.input}
          />
          <button type="submit" className={styles.button}>
            Shorten
          </button>
        </form>
        {shortUrl && (
          <div className={styles.result}>
            <p>Short URL:</p>
            <a href={shortUrl} target="_blank" rel="noopener noreferrer">
              {shortUrl}
            </a>
          </div>
        )}
        {error && <p className={styles.error}>{error}</p>}
      </div>
    </main>
  );
}
