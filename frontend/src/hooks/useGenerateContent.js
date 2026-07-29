import { useState, useRef, useCallback } from 'react';
import { parseAIResponse } from '../utils/parseAIResponse';

export const useGenerateContent = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  
  const abortControllerRef = useRef(null);

  const generate = useCallback(async (topic) => {
    // Prevent stale responses (Race Condition Handling)
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    setLoading(true);
    setError(null);
    setData(null);

    try {
      // Setup a timeout
      const timeoutId = setTimeout(() => abortController.abort(), 30000); // 30s timeout

      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/api/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ topic }),
        signal: abortController.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errData = await response.json().catch(() => null);
        throw new Error(errData?.error || `Server responded with status ${response.status}`);
      }

      const rawData = await response.json();
      
      // Strict JSON Validation
      const validatedData = parseAIResponse(rawData);
      
      setData(validatedData);
      
    } catch (err) {
      if (err.name === 'AbortError') {
        console.log('Request aborted (either user triggered or timeout)');
        setError('Request timed out or was cancelled. Please try again.');
      } else {
        setError(err.message || 'An unexpected error occurred.');
      }
    } finally {
      if (abortControllerRef.current === abortController) {
        setLoading(false);
      }
    }
  }, []);

  const reset = () => {
    setData(null);
    setError(null);
    setLoading(false);
  }

  return {
    generate,
    loading,
    error,
    data,
    reset,
    setData
  };
};
