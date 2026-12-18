import { useState } from 'react';

const emailAddress = 'sreemahit@gmail.com';

export function App() {
  const [copyNotice, setCopyNotice] = useState<{ id: number; text: string } | null>(null);

  async function copyEmail() {
    let text = 'Copied to clipboard';
    try {
      await navigator.clipboard.writeText(emailAddress);
    } catch {
      text = 'Couldn’t copy email';
    }
    setCopyNotice((previous) => ({ id: (previous?.id ?? 0) + 1, text }));
  }

  return (
    <main className="portfolio">
      <header>
        <h1>Hi!</h1>
        <p>
          I’m Mahit, a senior product designer. I’ve dabbled in both
          consumer and enterprise design.
        </p>
        <nav className="contact" aria-label="Contact">
          <a href="https://www.linkedin.com/in/mahitmunakala" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <span className="email-copy">
            <button type="button" onClick={copyEmail}>Email</button>
            <span role="status">
              {copyNotice && (
                <span
                  key={copyNotice.id}
                  className="copy-toast"
                  onAnimationEnd={() => setCopyNotice(null)}
                >
                  {copyNotice.text}
                </span>
              )}
            </span>
          </span>
        </nav>
      </header>

      <div className="work">
        <p>
          At Cisco, I work on{' '}
          <a href="https://www.cisco.com/site/us/en/products/security/ai-defense/index.html" target="_blank" rel="noopener noreferrer">
            AI Red Teaming
          </a>{' '}
          in AI Defense. I was also the founding and sole designer for{' '}
          <a href="https://blogs.cisco.com/ai/introducing-cisco-ai-defense-explorer" target="_blank" rel="noopener noreferrer">
            Explorer Edition
          </a>
          , taking it from early design to launch.
        </p>
        <p>
          At JPMorgan Chase, I redesigned enrollment for{' '}
          <a href="https://www.chase.com/personal/financial-tools/monitor/free-credit-score" target="_blank" rel="noopener noreferrer">
            Credit Journey
          </a>{' '}
          and led discovery and enrollment design for{' '}
          <a href="https://www.chase.com/business/banking/credit-journey" target="_blank" rel="noopener noreferrer">
            Business Credit Journey
          </a>
          .
        </p>
        <p>
          On the side, I built{' '}
          <a href="https://apps.apple.com/us/app/effortless-budget/id6756936860" target="_blank" rel="noopener noreferrer">
            Effortless Budget
          </a>{' '}
          to make it easier to see what you have left to spend. I’m building
          Effortless Recall, an app where you can say or type what you want to
          remember and ask for it later.
        </p>
      </div>
    </main>
  );
}
