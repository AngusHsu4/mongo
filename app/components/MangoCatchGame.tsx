"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type GameStatus = "ready" | "playing" | "finished";

type FallingMango = {
  id: number;
  left: number;
};

const GAME_DURATION = 15;

export default function MangoCatchGame() {
  const [status, setStatus] = useState<GameStatus>("ready");
  const [secondsLeft, setSecondsLeft] = useState(GAME_DURATION);
  const [score, setScore] = useState(0);
  const [mangoes, setMangoes] = useState<FallingMango[]>([]);
  const nextMangoId = useRef(0);

  useEffect(() => {
    if (status !== "playing") return;

    const endTime = Date.now() + GAME_DURATION * 1000;
    const countdown = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
      setSecondsLeft(remaining);
      if (remaining === 0) {
        window.clearInterval(countdown);
        setStatus("finished");
        setMangoes([]);
      }
    }, 1000);

    const spawning = window.setInterval(() => {
      setMangoes((current) => [
        ...current,
        { id: nextMangoId.current++, left: 8 + Math.random() * 84 },
      ]);
    }, 500);

    return () => {
      window.clearInterval(countdown);
      window.clearInterval(spawning);
    };
  }, [status]);

  function startGame() {
    setScore(0);
    setSecondsLeft(GAME_DURATION);
    setMangoes([]);
    setStatus("playing");
  }

  function catchMango(id: number) {
    setMangoes((current) => current.filter((mango) => mango.id !== id));
    setScore((current) => current + 1);
  }

  function removeMango(id: number) {
    setMangoes((current) => current.filter((mango) => mango.id !== id));
  }

  return (
    <div className="catch-game">
      <div className="game-scoreboard" aria-live="polite">
        <div>
          <span>剩餘時間</span>
          <strong>{secondsLeft}<small> 秒</small></strong>
        </div>
        <div>
          <span>接到芒果</span>
          <strong>{score}<small> 顆</small></strong>
        </div>
      </div>

      <div className="catch-field" aria-label="芒果掉落區">
        {status === "playing" ? (
          mangoes.map((mango) => (
            <button
              className="catch-mango"
              key={mango.id}
              type="button"
              style={{ left: `${mango.left}%` }}
              aria-label="接住芒果"
              onClick={() => catchMango(mango.id)}
              onAnimationEnd={() => removeMango(mango.id)}
            >
              <Image src="/images/mango.jpg" alt="" width={64} height={64} />
            </button>
          ))
        ) : (
          <div className="game-overlay">
            {status === "ready" ? (
              <>
                <span className="game-overlay-mark" aria-hidden="true">芒</span>
                <p>準備好接芒果了嗎？</p>
                <button className="button button-dark game-start" type="button" onClick={startGame}>
                  開始遊戲 <span aria-hidden="true">↗</span>
                </button>
              </>
            ) : (
              <>
                <span className="game-overlay-mark" aria-hidden="true">✓</span>
                <p>時間到！你接住了 <strong>{score}</strong> 顆芒果。</p>
                <button className="button button-dark game-start" type="button" onClick={startGame}>
                  再玩一次 <span aria-hidden="true">↻</span>
                </button>
              </>
            )}
          </div>
        )}
      </div>
      <p className="game-tip" aria-live="polite">
        {status === "playing" ? "點擊畫面中落下的芒果來得分！" : "準備好後按下開始，挑戰 15 秒接芒果。"}
      </p>
    </div>
  );
}
