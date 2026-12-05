/**
 * BOX OR ART — Messaging Store & Cross-Tab Sync Engine
 * Manages User-to-Admin conversations in localStorage with live BroadcastChannel & storage sync.
 */

(function (global) {
  const STORAGE_KEY = "boa_messaging_threads_v1";
  const PROFILE_KEY = "boa_user_profile_v1";
  const CHANNEL_NAME = "boa_messaging_channel_v1";

  function escapeHtml(str) {
    if (typeof str !== "string") return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatTime(isoString) {
    if (!isoString) return "";
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return "";
    const now = new Date();
    const sameDay =
      date.getDate() === now.getDate() &&
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear();

    const timeStr = date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    if (sameDay) return timeStr;
    return `${date.toLocaleDateString([], { month: "short", day: "numeric" })} • ${timeStr}`;
  }

  function createSeedThreads() {
    const now = Date.now();
    return [
      {
        id: "thread-client-sample-1",
        ownerId: "client-maya",
        userName: "Maya Lin",
        userPhone: "+1 (555) 234-8910",
        userEmail: "maya@auracraft.example.com",
        subject: "Aura Craft Storefront Sync",
        status: "open",
        createdAt: new Date(now - 1000 * 60 * 48).toISOString(),
        updatedAt: new Date(now - 1000 * 60 * 14).toISOString(),
        unreadByAdmin: 1,
        unreadByUser: 0,
        messages: [
          {
            id: "msg-seed-1",
            sender: "user",
            senderName: "Maya Lin",
            text: "Hi Admin team! We just uploaded 12 new Alabaster lamp variants—can you verify the BrandSync inventory webhook is active?",
            timestamp: new Date(now - 1000 * 60 * 14).toISOString()
          }
        ]
      }
    ];
  }

  class MessagingStore {
    constructor() {
      this.listeners = new Set();
      this.channel = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel(CHANNEL_NAME) : null;

      if (!localStorage.getItem(STORAGE_KEY)) {
        this._saveThreads(createSeedThreads(), false);
      }

      if (this.channel) {
        this.channel.addEventListener("message", (event) => {
          if (event.data && event.data.type === "threads_updated") {
            this._emit("external_update", event.data.payload || {});
          }
        });
      }

      window.addEventListener("storage", (event) => {
        if (event.key === STORAGE_KEY) {
          this._emit("external_update", {});
        }
      });
    }

    subscribe(callback) {
      this.listeners.add(callback);
      return () => this.listeners.delete(callback);
    }

    _emit(eventType, detail = {}) {
      this.listeners.forEach((cb) => {
        try {
          cb(eventType, detail);
        } catch (err) {
          console.error("Messaging listener error:", err);
        }
      });
    }

    getUserProfile() {
      try {
        const raw = localStorage.getItem(PROFILE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          return {
            ownerId: parsed.ownerId || "user-current",
            name: parsed.name || "Guest Visitor",
            email: parsed.email || ""
          };
        }
      } catch (_) {}
      const fallback = { ownerId: "user-current", name: "Guest Visitor", email: "" };
      localStorage.setItem(PROFILE_KEY, JSON.stringify(fallback));
      return fallback;
    }

    saveUserProfile({ name, email }) {
      const current = this.getUserProfile();
      const updated = {
        ownerId: current.ownerId,
        name: (name || "").trim() || "Guest Visitor",
        email: (email || "").trim()
      };
      localStorage.setItem(PROFILE_KEY, JSON.stringify(updated));
      this._emit("profile_updated", updated);
      return updated;
    }

    getThreads() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const list = raw ? JSON.parse(raw) : [];
        return Array.isArray(list)
          ? list.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
          : [];
      } catch (_) {
        return [];
      }
    }

    getUserThreads() {
      const profile = this.getUserProfile();
      return this.getThreads().filter((t) => t.ownerId === profile.ownerId);
    }

    getThreadById(threadId) {
      return this.getThreads().find((t) => t.id === threadId) || null;
    }

    _saveThreads(threads, broadcast = true, meta = {}) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(threads));
      if (broadcast && this.channel) {
        this.channel.postMessage({ type: "threads_updated", payload: meta });
      }
      this._emit("threads_updated", meta);
    }

    createThread({ subject, initialMessage, userName, userPhone, userEmail }) {
      const profile = this.saveUserProfile({
        name: userName || this.getUserProfile().name,
        email: userEmail !== undefined ? userEmail : this.getUserProfile().email
      });

      const now = new Date().toISOString();
      const threadId = `thread-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const trimmedMsg = (initialMessage || "").trim();

      const newThread = {
        id: threadId,
        ownerId: profile.ownerId,
        userName: profile.name,
        userPhone: (userPhone || "").trim(),
        userEmail: profile.email,
        subject: (subject || "").trim() || "Direct Message",
        status: "open",
        createdAt: now,
        updatedAt: now,
        unreadByAdmin: trimmedMsg ? 1 : 0,
        unreadByUser: 0,
        messages: trimmedMsg
          ? [
              {
                id: `msg-${Date.now()}`,
                sender: "user",
                senderName: profile.name,
                text: trimmedMsg,
                timestamp: now
              }
            ]
          : []
      };

      const threads = this.getThreads();
      threads.unshift(newThread);
      this._saveThreads(threads, true, { action: "user_message", threadId });
      return newThread;
    }

    sendUserMessage(threadId, text, userProfileOverride) {
      const cleanText = (text || "").trim();
      if (!cleanText) return null;

      const profile = userProfileOverride
        ? this.saveUserProfile(userProfileOverride)
        : this.getUserProfile();

      const threads = this.getThreads();
      let thread = threads.find((t) => t.id === threadId);

      if (!thread) {
        return this.createThread({
          subject: "Direct Message to Admin",
          initialMessage: cleanText,
          userName: profile.name,
          userEmail: profile.email
        });
      }

      const now = new Date().toISOString();
      thread.userName = profile.name;
      thread.userEmail = profile.email;
      thread.status = "open";
      thread.updatedAt = now;
      thread.unreadByAdmin = (thread.unreadByAdmin || 0) + 1;
      thread.messages.push({
        id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        sender: "user",
        senderName: profile.name,
        text: cleanText,
        timestamp: now
      });

      this._saveThreads(threads, true, { action: "user_message", threadId: thread.id });
      return thread;
    }

    sendAdminReply(threadId, text, adminName = "Box or Art Admin") {
      const cleanText = (text || "").trim();
      if (!cleanText) return null;

      const threads = this.getThreads();
      const thread = threads.find((t) => t.id === threadId);
      if (!thread) return null;

      const now = new Date().toISOString();
      thread.updatedAt = now;
      thread.unreadByAdmin = 0;
      thread.unreadByUser = (thread.unreadByUser || 0) + 1;
      thread.messages.push({
        id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        sender: "admin",
        senderName: adminName,
        text: cleanText,
        timestamp: now
      });

      this._saveThreads(threads, true, { action: "admin_reply", threadId: thread.id });
      return thread;
    }

    markReadByAdmin(threadId) {
      const threads = this.getThreads();
      const thread = threads.find((t) => t.id === threadId);
      if (!thread || !thread.unreadByAdmin) return;
      thread.unreadByAdmin = 0;
      this._saveThreads(threads, true, { action: "read_by_admin", threadId });
    }

    markReadByUser(threadId) {
      const threads = this.getThreads();
      const thread = threads.find((t) => t.id === threadId);
      if (!thread || !thread.unreadByUser) return;
      thread.unreadByUser = 0;
      this._saveThreads(threads, true, { action: "read_by_user", threadId });
    }

    toggleThreadStatus(threadId) {
      const threads = this.getThreads();
      const thread = threads.find((t) => t.id === threadId);
      if (!thread) return null;
      thread.status = thread.status === "resolved" ? "open" : "resolved";
      thread.updatedAt = new Date().toISOString();
      this._saveThreads(threads, true, { action: "status_changed", threadId });
      return thread;
    }

    deleteThread(threadId) {
      const threads = this.getThreads().filter((t) => t.id !== threadId);
      this._saveThreads(threads, true, { action: "thread_deleted", threadId });
    }

    getAdminUnreadCount() {
      return this.getThreads().reduce((sum, t) => sum + (t.unreadByAdmin || 0), 0);
    }

    getUserUnreadCount() {
      return this.getUserThreads().reduce((sum, t) => sum + (t.unreadByUser || 0), 0);
    }
  }

  global.BoaMessaging = {
    MessagingStore,
    escapeHtml,
    formatTime
  };
})(window);
