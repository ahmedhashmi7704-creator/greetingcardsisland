import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

// Node.js backend URL
const API_URL = "http://localhost:5000/api/content";

const ContentContext = createContext(null);

export function ContentProvider({ children }) {
  const [content, setContent] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllContent();
  }, []);

  const fetchAllContent = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      if (data.success) setContent(data.data);
    } catch (err) {
      console.error("Failed to load CMS content:", err);
    } finally {
      setLoading(false);
    }
  };

  const saveContent = useCallback(async (page_key, contentObj) => {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ page_key, content: contentObj }),
      });
      const data = await res.json();
      if (data.success) {
        setContent((prev) => ({ ...prev, [page_key]: contentObj }));
      }
      return data;
    } catch (err) {
      console.error("Save error:", err);
      return { success: false, message: err.message };
    }
  }, []);

  return (
    <ContentContext.Provider value={{ content, loading, saveContent, refetch: fetchAllContent }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent(pageKey) {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent must be inside ContentProvider");
  return {
    data: ctx.content[pageKey] || null,
    loading: ctx.loading,
    saveContent: ctx.saveContent,
    allContent: ctx.content,
  };
}

export default ContentContext;
