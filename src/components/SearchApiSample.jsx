import React, { useState } from "react";
import { apiClient } from "../common/apiClient";
import { useScreenLock } from "../common/useScreenLock";
import { ScreenLockDialog } from "./ScreenLockDialog";

export const SearchApiSample = () => {
  const [keyword, setKeyword] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const isLocked = useScreenLock();

  const clearMessages = () => {
    setError("");
    setResult(null);
  };

  const handleSearch = async () => {
    clearMessages();

    try {
      const data = await apiClient.get("/api/users", { keyword }, { "X-Request-Source": "sample" });
      setResult(data);
    } catch (apiError) {
      setError(`${apiError.message} (status: ${apiError.status})`);
    }
  };

  const handleCreate = async () => {
    clearMessages();

    try {
      const data = await apiClient.post(
        "/api/users",
        { name: keyword || "new-user" },
        { "Content-Type": "application/json" },
      );
      setResult(data);
    } catch (apiError) {
      setError(`${apiError.message} (status: ${apiError.status})`);
    }
  };

  const handleDelete = async () => {
    clearMessages();

    try {
      const data = await apiClient.delete("/api/users", { keyword }, { "X-Delete-Reason": "sample" });
      setResult(data);
    } catch (apiError) {
      setError(`${apiError.message} (status: ${apiError.status})`);
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <h2>Axios APIアクセス共通部品サンプル</h2>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="検索キーワード"
          style={{ padding: 8, minWidth: 220 }}
        />
        <button onClick={handleSearch}>GET検索</button>
        <button onClick={handleCreate}>POST作成</button>
        <button onClick={handleDelete}>DELETE削除</button>
      </div>

      {error && <p style={{ color: "red" }}>エラー: {error}</p>}
      {result && (
        <pre style={{ background: "#f6f8fa", padding: 12, borderRadius: 8 }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}

      <ScreenLockDialog open={isLocked} message="通信中です。しばらくお待ちください..." />
    </div>
  );
};
