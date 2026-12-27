import Link from "next/link";
import MangoCatchGame from "../components/MangoCatchGame";
import WelcomeGreeting from "../components/WelcomeGreeting";

export default function GamePage() {
  return (
    <main className="store-shell game-page">
      <header className="store-header">
        <div className="store-notice">
          <div>台灣芒果季節誌 <span>・</span> 產季限定供應</div>
          <WelcomeGreeting />
        </div>
        <div className="header-main">
          <Link className="brand" href="/" aria-label="南風果園首頁">
            <span className="brand-seal" aria-hidden="true">南</span>
            <span className="brand-name">南風果園<small>SOUTH ISLAND MANGO</small></span>
          </Link>
          <nav className="main-nav" aria-label="主要導覽">
            <Link href="/#story">認識芒果</Link>
            <Link href="/#products">嚴選商品</Link>
            <Link className="game-nav-current" href="/game" aria-current="page">小遊戲</Link>
            <Link href="/#order">選購說明</Link>
            <Link className="nav-buy" href="/#products">逛逛芒果 <span aria-hidden="true">↗</span></Link>
          </nav>
        </div>
      </header>

      <section className="catch-game-section" aria-labelledby="catch-game-title">
        <div className="game-heading">
          <span className="section-kicker">JUST FOR FUN / 15 SECONDS</span>
          <h1 id="catch-game-title">接芒果！</h1>
          <p>15 秒內點擊掉落的芒果，看看你能接住幾顆。</p>
          <span className="game-disclaimer">純娛樂小遊戲，不提供實際獎勵。</span>
        </div>
        <MangoCatchGame />
      </section>

      <footer className="game-footer">
        <Link href="/">← 回到南風果園</Link>
        <span>TAIWAN MANGO, IN SEASON.</span>
      </footer>
    </main>
  );
}
