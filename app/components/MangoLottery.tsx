"use client";

import { useEffect, useRef, useState } from "react";

type DrawResult = "won" | "lost" | null;

export default function MangoLottery() {
  const [isOpen, setIsOpen] = useState(false);
  const [result, setResult] = useState<DrawResult>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  function openLottery() {
    setResult(null);
    setIsOpen(true);
  }

  function draw() {
    setResult(Math.random() < 0.1 ? "won" : "lost");
  }

  return (
    <>
      <button className="button button-lottery" type="button" onClick={openLottery}>
        抽芒果 9 折券 <span aria-hidden="true">✳</span>
      </button>
      <dialog
        className="lottery-dialog"
        ref={dialogRef}
        aria-labelledby="lottery-title"
        onCancel={() => setIsOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setIsOpen(false);
        }}
      >
        <div className="lottery-content">
          <button
            className="lottery-close"
            type="button"
            aria-label="關閉抽獎視窗"
            onClick={() => setIsOpen(false)}
          >
            ×
          </button>
          <span className="section-kicker">A LITTLE SUMMER SURPRISE</span>
          <div className="lottery-fruit" aria-hidden="true">芒</div>
          <h2 id="lottery-title">芒果好運抽抽樂</h2>
          {result === null ? (
            <>
              <p>試試手氣，有 10% 機會抽中芒果商品 9 折優惠券。</p>
              <button className="button button-dark lottery-draw" type="button" onClick={draw}>
                開始抽獎 <span aria-hidden="true">↗</span>
              </button>
            </>
          ) : result === "won" ? (
            <div className="lottery-result" aria-live="polite">
              <h3>恭喜抽中 9 折優惠券！</h3>
              <p>你的芒果優惠券代碼</p>
              <strong className="lottery-code">MANGO10</strong>
            </div>
          ) : (
            <div className="lottery-result" aria-live="polite">
              <h3>差一點點，好運正在熟成。</h3>
              <p>這次沒有抽中，再來挑一箱當季芒果吧！</p>
            </div>
          )}
          {result !== null && (
            <button
              className="lottery-done"
              type="button"
              onClick={() => setIsOpen(false)}
            >
              收下好心情
            </button>
          )}
          <span className="lottery-odds">每次開啟可抽獎一次・中獎機率 10%</span>
        </div>
      </dialog>
    </>
  );
}
