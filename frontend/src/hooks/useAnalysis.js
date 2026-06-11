// frontend/src/hooks/useAnalysis.js
// Global state for analysis results + history, shared across pages.

import React, { createContext, useContext, useState, useCallback } from "react";
import axios from "axios";

const AnalysisContext = createContext(null);

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000";

export function AnalysisProvider({ children }) {
  const [result, setResult]     = useState(null);   // latest analysis
  const [history, setHistory]   = useState([]);     // all analyses this session
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(null);

  const analyze = useCallback(async (text) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.post(`${API_BASE}/analyze`, { text });
      setResult(data);
      setHistory((prev) => [data, ...prev].slice(0, 50));
      return data;
    } catch (err) {
      const msg = err.response?.data?.error || "Analysis failed. Is the backend running?";
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    const { data } = await axios.get(`${API_BASE}/stats`);
    return data;
  }, []);

  return (
    <AnalysisContext.Provider value={{ result, history, loading, error, analyze, fetchStats }}>
      {children}
    </AnalysisContext.Provider>
  );
}

export function useAnalysis() {
  const ctx = useContext(AnalysisContext);
  if (!ctx) throw new Error("useAnalysis must be used inside AnalysisProvider");
  return ctx;
}
