"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";

const STORAGE_KEY = "south-island-mango-visitor-name";
const NAME_CHANGE_EVENT = "south-island-mango-visitor-name-change";

function subscribeToName(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(NAME_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(NAME_CHANGE_EVENT, callback);
  };
}

function getNameSnapshot() {
  return window.localStorage.getItem(STORAGE_KEY);
}

function getServerNameSnapshot() {
  return undefined;
}

export default function WelcomeGreeting() {
  const name = useSyncExternalStore(
    subscribeToName,
    getNameSnapshot,
    getServerNameSnapshot,
  );
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (name === null && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
    }
    if (name !== null && dialog.open) dialog.close();
  }, [name]);

  function saveName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = input.trim();
    if (!trimmedName) {
      setError("請輸入稱呼，讓我們知道怎麼歡迎你。");
      inputRef.current?.focus();
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, trimmedName);
    window.dispatchEvent(new Event(NAME_CHANGE_EVENT));
  }

  return (
    <>
      {name && <span className="welcome-greeting">歡迎，{name}</span>}
      <dialog
        className="welcome-dialog"
        ref={dialogRef}
        aria-labelledby="welcome-title"
        onCancel={(event) => {
          if (!name) event.preventDefault();
        }}
      >
        <div className="welcome-content">
          <span className="section-kicker">A WARM WELCOME</span>
          <div className="welcome-fruit" aria-hidden="true">南</div>
          <h2 id="welcome-title">歡迎來到南風果園</h2>
          <p>先告訴我們怎麼稱呼你，為你送上一句專屬問候。</p>
          <form className="welcome-form" onSubmit={saveName}>
            <label htmlFor="visitor-name">你的稱呼</label>
            <input
              ref={inputRef}
              id="visitor-name"
              name="visitorName"
              type="text"
              autoComplete="nickname"
              maxLength={24}
              placeholder="例如：小南"
              value={input}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "welcome-error" : undefined}
              onChange={(event) => {
                setInput(event.target.value);
                if (error) setError("");
              }}
              required
            />
            {error && <span className="welcome-error" id="welcome-error">{error}</span>}
            <button className="button button-dark welcome-submit" type="submit">
              開始逛逛 <span aria-hidden="true">↗</span>
            </button>
          </form>
        </div>
      </dialog>
    </>
  );
}
