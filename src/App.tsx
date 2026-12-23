import { FormEvent, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { ArrowRight, Check, FileArchive, MapPin } from 'lucide-react';

const wave = keyframes`
  0%, 100% { transform: scaleY(0.35); }
  50% { transform: scaleY(1); }
`;

const LandingDetails = styled.div`
  min-height: 100vh;
  background: var(--white);

  .header {
    position: sticky;
    top: 0;
    z-index: 20;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    padding: 16px clamp(20px, 5vw, 64px);
    background: rgba(255, 255, 255, 0.94);
    border-bottom: 1px solid var(--line);
    backdrop-filter: blur(14px);

    .logo {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 22px;
      font-weight: 800;
      letter-spacing: -0.04em;

      .mark {
        display: grid;
        place-items: center;
        width: 38px;
        height: 38px;
        border-radius: 11px;
        background: var(--green);
        color: var(--white);
        font-size: 19px;
        letter-spacing: -0.08em;
      }
    }

    nav {
      display: flex;
      align-items: center;
      gap: clamp(16px, 3vw, 36px);
      color: var(--muted);
      font-weight: 600;

      a:hover {
        color: var(--green-dark);
      }
    }

    .join {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      border: 0;
      border-radius: 999px;
      padding: 11px 18px;
      background: var(--green);
      color: var(--white);
      font-weight: 750;
      cursor: pointer;
      transition: background 0.2s ease, transform 0.2s ease;

      &:hover {
        background: var(--green-dark);
        transform: translateY(-1px);
      }
    }

    @media (max-width: 680px) {
      nav a {
        display: none;
      }
    }
  }

  .hero {
    max-width: 1120px;
    margin: 0 auto;
    padding: clamp(64px, 10vw, 124px) 24px 72px;
    text-align: center;

    .badge {
      display: inline-flex;
      padding: 8px 14px;
      border: 1px solid var(--line);
      border-radius: 999px;
      background: var(--mint);
      color: var(--green-deep);
      font-size: 12px;
      font-weight: 850;
      letter-spacing: 0.16em;
    }

    h1 {
      max-width: 900px;
      margin: 28px auto 22px;
      font-size: clamp(44px, 7vw, 84px);
      line-height: 0.98;
      letter-spacing: -0.065em;
    }

    .sub {
      max-width: 680px;
      margin: 0 auto;
      color: var(--muted);
      font-size: clamp(18px, 2.4vw, 22px);
      line-height: 1.55;
    }

    .ask {
      display: flex;
      align-items: center;
      gap: 8px;
      max-width: 720px;
      margin: 38px auto 0;
      padding: 7px 7px 7px 24px;
      border: 1px solid var(--line);
      border-radius: 999px;
      box-shadow: var(--shadow);

      input {
        flex: 1;
        min-width: 0;
        border: 0;
        outline: 0;
        color: var(--ink);
        background: transparent;
        font-size: 16px;
      }

      button {
        display: grid;
        place-items: center;
        flex: 0 0 auto;
        width: 48px;
        height: 48px;
        border: 0;
        border-radius: 50%;
        background: var(--green);
        color: var(--white);
        cursor: pointer;

        &:hover {
          background: var(--green-dark);
        }
      }
    }

    .confirmation {
      max-width: 720px;
      margin: 20px auto 0;
      padding: 16px 20px;
      border: 1px solid var(--line);
      border-radius: 18px;
      background: var(--mint);
      color: var(--green-deep);
      line-height: 1.55;
      text-align: left;
    }

    .demo {
      max-width: 880px;
      margin: 54px auto 0;
      padding: clamp(24px, 4vw, 40px);
      border: 1px solid var(--line);
      border-radius: 28px;
      background: linear-gradient(180deg, var(--white), var(--mint-soft));
      box-shadow: var(--shadow);
      text-align: left;

      .demo-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        color: var(--muted);
        font-weight: 700;

        .file {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--green-deep);
        }
      }

      .waveform {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: clamp(3px, 0.8vw, 7px);
        height: 150px;
        margin: 28px 0;
        overflow: hidden;

        span {
          flex: 0 0 auto;
          width: clamp(4px, 0.9vw, 8px);
          border-radius: 999px;
          background: var(--green);
          transform-origin: center;
          animation: ${wave} 1.15s ease-in-out infinite;
        }
      }

      .stats {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 16px;

        .stat {
          padding: 20px;
          border: 1px solid var(--line);
          border-radius: 20px;
          background: var(--white);

          strong {
            display: block;
            font-size: clamp(28px, 4vw, 42px);
            letter-spacing: -0.05em;
          }

          small {
            color: var(--muted);
            font-weight: 650;
          }
        }
      }

      .compress {
        width: 100%;
        margin-top: 20px;
        border: 0;
        border-radius: 999px;
        padding: 16px 22px;
        background: var(--green);
        color: var(--white);
        font-weight: 800;
        cursor: pointer;

        &:hover {
          background: var(--green-dark);
        }
      }

      @media (max-width: 620px) {
        .stats {
          grid-template-columns: 1fr;
        }
      }
    }
  }

  .section {
    padding: clamp(72px, 9vw, 112px) clamp(20px, 5vw, 64px);

    .inner {
      max-width: 1120px;
      margin: 0 auto;
    }

    h2 {
      max-width: 760px;
      font-size: clamp(38px, 5.5vw, 64px);
      line-height: 1.02;
      letter-spacing: -0.055em;
    }

    .lead {
      max-width: 680px;
      margin-top: 18px;
      color: var(--muted);
      font-size: 19px;
      line-height: 1.6;
    }

    .cards {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
      margin-top: 44px;

      .card {
        padding: 30px;
        border: 1px solid var(--line);
        border-radius: 24px;
        background: var(--white);

        .eyebrow {
          color: var(--green);
          font-size: 12px;
          font-weight: 850;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }

        h3 {
          margin: 14px 0 12px;
          font-size: 28px;
          letter-spacing: -0.04em;
        }

        p {
          color: var(--muted);
          line-height: 1.65;
        }
      }

      @media (max-width: 860px) {
        grid-template-columns: 1fr;
      }
    }
  }

  .mint {
    background: var(--mint);
  }

  .team .cards {
    grid-template-columns: repeat(3, 1fr);

    @media (max-width: 860px) {
      grid-template-columns: 1fr;
    }
  }

  .footer {
    padding: 56px clamp(20px, 5vw, 64px);
    background: var(--mint);
    border-top: 1px solid var(--line);

    .inner {
      display: flex;
      justify-content: space-between;
      gap: 32px;
      max-width: 1120px;
      margin: 0 auto;

      .logo {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 22px;
        font-weight: 800;
        letter-spacing: -0.04em;

        .mark {
          display: grid;
          place-items: center;
          width: 38px;
          height: 38px;
          border-radius: 11px;
          background: var(--green);
          color: var(--white);
          font-size: 19px;
        }
      }

      .address {
        display: flex;
        gap: 8px;
        margin-top: 18px;
        color: var(--muted);
        line-height: 1.55;
      }

      .disclaimer {
        max-width: 520px;
        color: var(--muted);
        line-height: 1.65;
      }

      @media (max-width: 720px) {
        flex-direction: column;
      }
    }
  }
`;

const productCards = [
  {
    eyebrow: 'Core',
    title: 'Middle-out',
    text: 'Our compression works from the middle out instead of top-down or bottom-up. The maths came from an unexpected whiteboard session.',
  },
  {
    eyebrow: 'Benchmark',
    title: 'Weissman 5.2',
    text: 'The highest score ever recorded live on stage at TechCrunch Disrupt. The previous best was 2.89.',
  },
  {
    eyebrow: 'Quality',
    title: 'Lossless',
    text: 'Every bit comes back exactly as it went in. Audio, video, 3D video, and whatever comes after 3D video.',
  },
];

const pivotCards = [
  {
    eyebrow: 'Pivot 1',
    title: 'The platform',
    text: 'A compression cloud for developers. Loved by engineers, baffling to everyone in the focus group.',
  },
  {
    eyebrow: 'Pivot 2',
    title: 'The box',
    text: 'A data-centre appliance. Rectangular, beige, and deeply resented by the people who built it.',
  },
  {
    eyebrow: 'Pivot 3',
    title: 'PiperNet',
    text: 'A new, decentralised internet running on the phones in everyone’s pockets. Works a little too well.',
  },
];

const teamCards = [
  {
    eyebrow: 'Founder, CEO',
    title: 'Richard Hendricks',
    text: 'Invented middle-out. Still gets sick before board meetings.',
  },
  {
    eyebrow: 'Systems',
    title: 'Bertram Gilfoyle',
    text: 'Built the servers by hand and named the best one Anton.',
  },
  {
    eyebrow: 'Engineering',
    title: 'Dinesh Chugtai',
    text: 'Writes the Java. Briefly owned a gold chain.',
  },
  {
    eyebrow: 'Operations',
    title: 'Jared Dunn',
    text: 'Left a safe job at Hooli for this and has never once complained.',
  },
  {
    eyebrow: 'Board, 10%',
    title: 'Erlich Bachman',
    text: 'Owns ten percent of the company and will mention it.',
  },
  {
    eyebrow: 'Friend of the company',
    title: 'Big Head',
    text: 'Keeps failing upward at remarkable speed.',
  },
];

const bars = Array.from({ length: 56 }, (_, index) => {
  const height = 28 + Math.abs(Math.sin(index * 0.72)) * 92 + (index % 5) * 5;
  return { height, delay: `${(index % 14) * 0.07}s` };
});

export default function App() {
  const [joined, setJoined] = useState(false);
  const [compressed, setCompressed] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [answer, setAnswer] = useState('');

  function ask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = prompt.trim() || 'anything';
    setAnswer(
      `Consider it compressed. Pied Piper would take “${value}”, run it middle-out, and hand every bit back at a Weissman score of 5.2. Jared has already added you to the beta list and apologised twice for the wait.`,
    );
    setJoined(true);
  }

  return (
    <LandingDetails>
      <header className="header">
        <a className="logo" href="#top" aria-label="Pied Piper home">
          <span className="mark">pp</span>
          <span>pied piper</span>
        </a>
        <nav aria-label="Primary">
          <a href="#product">Product</a>
          <a href="#pivots">Pivots</a>
          <a href="#team">Team</a>
          <button className="join" type="button" onClick={() => setJoined(true)}>
            {joined ? <Check size={17} /> : null}
            {joined ? "You're on the list" : 'Join the beta'}
          </button>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <span className="badge">TECHCRUNCH DISRUPT WINNER</span>
          <h1>Making the world a better place through compression.</h1>
          <p className="sub">
            Pied Piper shrinks any file to a fraction of its size and gives every bit back. Try it below.
          </p>

          <form className="ask" onSubmit={ask}>
            <input
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="Ask Pied Piper to compress anything"
              aria-label="Ask Pied Piper to compress anything"
            />
            <button type="submit" aria-label="Ask Pied Piper">
              <ArrowRight size={21} />
            </button>
          </form>

          {answer ? <p className="confirmation">{answer}</p> : null}

          <div className="demo" aria-label="Compression demo">
            <div className="demo-head">
              <span className="file">
                <FileArchive size={19} />
                3D video file
              </span>
              <span>{compressed ? 'Compressed middle-out' : 'Ready to compress'}</span>
            </div>
            <div className="waveform" aria-hidden="true">
              {bars.map((bar, index) => (
                <span
                  key={index}
                  style={{
                    height: `${compressed ? Math.max(18, bar.height * 0.42) : bar.height}px`,
                    animationDelay: bar.delay,
                  }}
                />
              ))}
            </div>
            <div className="stats">
              <div className="stat">
                <strong>{compressed ? '462 MB' : '2.4 GB'}</strong>
                <small>3D video file</small>
              </div>
              <div className="stat">
                <strong>{compressed ? '5.2' : '0.0'}</strong>
                <small>Weissman score</small>
              </div>
              <div className="stat">
                <strong>{compressed ? 'Lossless' : 'Raw'}</strong>
                <small>Quality</small>
              </div>
            </div>
            <button className="compress" type="button" onClick={() => setCompressed((value) => !value)}>
              {compressed ? 'Decompress' : 'Compress it'}
            </button>
          </div>
        </section>

        <section className="section mint" id="product">
          <div className="inner">
            <h2>One algorithm. Every file.</h2>
            <p className="lead">Search, store and stream anything at a fraction of the size.</p>
            <div className="cards">
              {productCards.map((card) => (
                <article className="card" key={card.title}>
                  <span className="eyebrow">{card.eyebrow}</span>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="pivots">
          <div className="inner">
            <h2>We&apos;ve pivoted. A few times.</h2>
            <p className="lead">Each one made sense in the room.</p>
            <div className="cards">
              {pivotCards.map((card) => (
                <article className="card" key={card.title}>
                  <span className="eyebrow">{card.eyebrow}</span>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section mint team" id="team">
          <div className="inner">
            <h2>Built in a house in Palo Alto.</h2>
            <p className="lead">Five people, one incubator, one very opinionated landlord.</p>
            <div className="cards">
              {teamCards.map((card) => (
                <article className="card" key={card.title}>
                  <span className="eyebrow">{card.eyebrow}</span>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="inner">
          <div>
            <a className="logo" href="#top" aria-label="Pied Piper home">
              <span className="mark">pp</span>
              <span>pied piper</span>
            </a>
            <p className="address">
              <MapPin size={18} />
              <span>
                5230 Newell Road
                <br />
                Palo Alto, California
              </span>
            </p>
          </div>
          <p className="disclaimer">
            Pied Piper is a fictional company from HBO&apos;s Silicon Valley. This open-source landing page is a fan-made
            parody and is not affiliated with HBO or Warner Bros. Discovery.
          </p>
        </div>
      </footer>
    </LandingDetails>
  );
}
