import Image from "next/image";
import Link from "next/link";
import MangoLottery from "./components/MangoLottery";
import WelcomeGreeting from "./components/WelcomeGreeting";

const products = [
  {
    name: "愛文芒果・嚐鮮箱",
    detail: "約 3 kg｜適合小家庭",
    price: "NT$ 680 起",
    image: "/images/mango-02.jpg",
    alt: "一整箱成熟的紅黃愛文芒果",
    label: "初次推薦",
  },
  {
    name: "愛文芒果・分享箱",
    detail: "約 5 kg｜與家人朋友分享",
    price: "NT$ 980 起",
    image: "/images/mango-03.jpg",
    alt: "切開後金黃色的芒果果肉",
    label: "人氣規格",
  },
  {
    name: "果園熟成・精選箱",
    detail: "顆顆挑選｜送禮自用皆宜",
    price: "NT$ 1,280 起",
    image: "/images/mango-04.jpg",
    alt: "枝葉間自然熟成的芒果",
    label: "季節限定",
  },
];

export default function Home() {
  return (
    <main className="store-shell" id="top">
      <header className="store-header">
        <div className="store-notice">
          <div>台灣芒果季節誌 <span>・</span> 產季限定供應</div>
          <WelcomeGreeting />
        </div>
        <div className="header-main">
          <a className="brand" href="#top" aria-label="南風果園首頁">
            <span className="brand-seal" aria-hidden="true">南</span>
            <span className="brand-name">南風果園<small>SOUTH ISLAND MANGO</small></span>
          </a>
          <nav className="main-nav" aria-label="主要導覽">
            <a href="#story">認識芒果</a>
            <a href="#products">嚴選商品</a>
            <Link href="/game">小遊戲</Link>
            <a href="#order">選購說明</a>
            <a className="nav-buy" href="#products">逛逛芒果 <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="hero-kicker"><span /> 台灣在地・芒果旬味</span>
          <h1 id="hero-title">把南國的<br />陽光，<em>送到家。</em></h1>
          <p>果香濃郁、果肉細緻，從熟悉的愛文開始，挑一箱屬於這個夏天的甜。</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#products">挑選當季芒果 <span aria-hidden="true">↓</span></a>
            <MangoLottery />
          </div>
          <div className="hero-note">
            <span>01 — 03</span>
            <span>從產地到餐桌，留住芒果最好的時候。</span>
          </div>
        </div>
        <div className="hero-photo">
          <Image
            src="/images/mango-01.jpg"
            alt="金黃色芒果實拍"
            fill
            priority
            sizes="(max-width: 700px) 100vw, 52vw"
            className="cover-image parallax-image"
          />
          <span className="photo-caption">愛文芒果・當季風味</span>
          <span className="photo-index">FIG. 01</span>
        </div>
        <span className="hero-side-label">TAIWAN MANGO / FIELD NOTES</span>
      </section>

      <section className="story-section" id="story">
        <div className="story-heading">
          <span className="section-kicker">A GOOD MANGO TAKES ITS TIME</span>
          <h2>甜，不必趕時間。</h2>
        </div>
        <div className="story-copy">
          <p>好吃的芒果，從樹上的日照開始。果實慢慢熟成，香氣與甜味也跟著累積，切開時，金黃果肉就是最簡單的答案。</p>
          <a href="#products">看看本季嚴選 <span aria-hidden="true">↘</span></a>
        </div>
        <div className="story-photo">
          <Image
            src="/images/mango-05.jpg"
            alt="芒果與其他熱帶水果的實拍"
            fill
            sizes="(max-width: 700px) 100vw, 42vw"
            className="cover-image parallax-image"
            style={{ objectPosition: "76% 55%" }}
          />
          <span>日照、風土，還有剛剛好的熟度。</span>
        </div>
        <div className="story-details">
          <div><strong>熟香</strong><span>果香飽滿，切開即聞得到</span></div>
          <div><strong>細緻</strong><span>柔軟多汁，適合直接品嚐</span></div>
          <div><strong>當令</strong><span>依產季供應，把握新鮮滋味</span></div>
        </div>
      </section>

      <section className="products-section" id="products">
        <div className="products-heading">
          <div>
            <span className="section-kicker">SHOP THE SEASON</span>
            <h2>挑一箱好芒果</h2>
          </div>
          <p>不同份量，同一份南國鮮甜。<br />售價為展示內容，可依實際販售調整。</p>
        </div>
        <div className="product-grid">
          {products.map((product, index) => (
            <article className="product-card" key={product.name}>
              <a className="product-image" href="#order" aria-label={`查看${product.name}選購說明`}>
                <Image
                  src={product.image}
                  alt={product.alt}
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw"
                  className="cover-image"
                />
                <span className="product-label">{product.label}</span>
                <span className="product-number">0{index + 1}</span>
              </a>
              <div className="product-info">
                <div>
                  <h3>{product.name}</h3>
                  <p>{product.detail}</p>
                </div>
                <span className="product-price">{product.price}</span>
              </div>
              <a className="product-link" href="#order">選購這個規格 <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
      </section>

      <section className="order-section" id="order">
        <div className="order-number">南風果園 / 2026</div>
        <div className="order-copy">
          <span className="section-kicker">A LITTLE TASTE OF SUMMER</span>
          <h2>今年的芒果，<br />留一箱給自己。</h2>
          <p>這是官網展示頁。商品價格、配送方式與實際下單連結，請依你的販售資訊更新。</p>
        </div>
        <a className="button button-light" href="#products">回到商品選購 <span aria-hidden="true">↑</span></a>
        <div className="order-fruit" aria-hidden="true">芒</div>
      </section>

      <footer className="store-footer">
        <a className="brand" href="#top" aria-label="南風果園首頁">
          <span className="brand-seal" aria-hidden="true">南</span>
          <span className="brand-name">南風果園<small>SOUTH ISLAND MANGO</small></span>
        </a>
        <p>把南國的好味道，送到日常。</p>
        <nav className="footer-nav" aria-label="頁尾導覽">
          <a href="#story">認識芒果</a>
          <a href="#products">嚴選商品</a>
          <a href="#order">選購說明</a>
        </nav>
        <a className="back-top" href="#top">回到頁首 ↑</a>
        <div className="footer-bottom">
          <span>TAIWAN MANGO, IN SEASON.</span>
          <span>© 2026 南風果園</span>
        </div>
      </footer>
    </main>
  );
}
