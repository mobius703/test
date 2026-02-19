import axios from "axios";

const client = axios.create({
  timeout: 10000,
});

let activeRequestCount = 0;
const lockListeners = new Set();

const notifyLockState = () => {
  const locked = activeRequestCount > 0;
  lockListeners.forEach((listener) => listener(locked));
};

const startLock = () => {
  activeRequestCount += 1;
  notifyLockState();
};

const endLock = () => {
  activeRequestCount = Math.max(0, activeRequestCount - 1);
  notifyLockState();
};

const toApiError = (error) => {
  if (error.response) {
    const { status, data } = error.response;

    switch (status) {
      case 400:
        return { status, message: "リクエスト内容が不正です。", detail: data };
      case 401:
        return { status, message: "認証に失敗しました。", detail: data };
      case 403:
        return { status, message: "この操作は許可されていません。", detail: data };
      case 404:
        return { status, message: "対象データが見つかりません。", detail: data };
      case 409:
        return { status, message: "データ競合が発生しました。", detail: data };
      case 500:
        return { status, message: "サーバー内部エラーが発生しました。", detail: data };
      default:
        return { status, message: `HTTPエラー: ${status}`, detail: data };
    }
  }

  if (error.request) {
    return { status: 0, message: "サーバーに接続できませんでした。", detail: null };
  }

  return { status: -1, message: error.message || "想定外エラー", detail: null };
};

const request = async (method, url, { params, data, headers } = {}) => {
  if (!url) {
    throw new Error("URLは必須です。");
  }

  startLock();

  try {
    const response = await client.request({
      method,
      url,
      params,
      data,
      headers,
    });

    return response.data;
  } catch (error) {
    throw toApiError(error);
  } finally {
    endLock();
  }
};

export const apiClient = {
  get: (url, params, headers) => request("get", url, { params, headers }),
  post: (url, data, headers) => request("post", url, { data, headers }),
  delete: (url, params, headers) => request("delete", url, { params, headers }),
};

export const subscribeScreenLock = (listener) => {
  lockListeners.add(listener);
  listener(activeRequestCount > 0);

  return () => {
    lockListeners.delete(listener);
  };
};
