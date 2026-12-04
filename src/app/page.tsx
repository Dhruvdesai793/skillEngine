'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, ArrowUpRight, BarChart3, BriefcaseBusiness, Check, ChevronRight, CircleDot, Command, FileSearch2, Network, ScanLine, Sparkles, Target, Upload, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

type Audience = 'candidate' | 'hiring';

const capabilities = [
  { icon: FileSearch2, code: '01', title: 'See the shape of your skills', text: 'Turn a resume into a clear map of strengths, adjacent skills, and the evidence behind each one.' },
  { icon: Target, code: '02', title: 'Find the right kind of fit', text: 'Compare the full context of a role with experience that can be easy to miss in a keyword scan.' },
  { icon: BarChart3, code: '03', title: 'Choose your next move', text: 'Explore market signals and practical next steps, from sharpening a skill to changing direction.' },
];

function Wordmark() {
  return <Link href="/" className="se-wordmark"><span className="se-mark"><Command size={17} strokeWidth={2.2} /></span><span>skill<span>engine</span></span></Link>;
}

function SkillMap() {
  return (
    <div className="se-map" aria-label="Illustrative map of connected skills">
      <div className="se-map-orbit se-map-orbit-outer" />
      <div className="se-map-orbit se-map-orbit-inner" />
      <div className="se-map-crosshair" />
      <svg className="se-map-lines" viewBox="0 0 420 420" aria-hidden="true">
        <path d="M210 210 108 115M210 210 312 92M210 210 340 226M210 210 284 333M210 210 100 310M108 115 312 92M312 92 340 226M340 226 284 333M284 333 100 310M100 310 108 115" />
      </svg>
      <span className="se-node se-node-center"><Network size={22} /></span>
      <span className="se-node se-node-one"><Zap size={16} /></span>
      <span className="se-node se-node-two"><BriefcaseBusiness size={16} /></span>
      <span className="se-node se-node-three"><Sparkles size={16} /></span>
      <span className="se-node se-node-four"><ScanLine size={16} /></span>
      <span className="se-map-label se-label-top">PRODUCT STRATEGY <b>82</b></span>
      <span className="se-map-label se-label-right">SYSTEMS THINKING <b>91</b></span>
      <span className="se-map-label se-label-bottom">TEAM LEADERSHIP <b>76</b></span>
      <span className="se-map-label se-label-left">FRONTEND SYSTEMS <b>94</b></span>
      <span className="se-map-center-tag">SKILL GRAPH <CircleDot size={10} /></span>
      <span className="se-map-coordinate">SG / 04.28<br />LIVE MODEL</span>
    </div>
  );
}

function MatchPreview({ audience }: { audience: Audience }) {
  const isCandidate = audience === 'candidate';
  return (
          <div className="se-preview-shell" id="product-preview" role="tabpanel" aria-labelledby={audience === 'candidate' ? 'candidate-preview-tab' : 'hiring-preview-tab'}>
      <div className="se-preview-bar"><span className="se-preview-lights"><i /><i /><i /></span><span>SKILL ENGINE / WORKSPACE</span><span className="se-preview-status"><span /> LIVE PREVIEW</span></div>
      <div className="se-preview-body">
        <div className="se-preview-rail"><div className="se-preview-rail-mark"><Command size={15} /></div><span className="active"><ScanLine size={15} /></span><span><Network size={15} /></span><span><BarChart3 size={15} /></span><div className="se-preview-avatar">JD</div></div>
        <div className="se-preview-content">
          <div className="se-preview-heading"><div><span className="se-overline">{isCandidate ? 'CANDIDATE WORKSPACE' : 'TALENT WORKSPACE'}</span><h3>{isCandidate ? 'Your next chapter.' : 'Meet the whole person.'}</h3></div><span className="se-preview-date">UPDATED JUST NOW</span></div>
          <div className="se-preview-maincard">
            <div className="se-preview-role"><span className="se-role-icon">{isCandidate ? <BriefcaseBusiness size={17} /> : <Target size={17} />}</span><div><strong>{isCandidate ? 'Senior Product Engineer' : 'Product Engineer · Candidate 04'}</strong><small>{isCandidate ? 'Northstar Studio · Remote' : 'Experience match · 5 years'}</small></div><ArrowUpRight size={16} className="se-preview-arrow" /></div>
            <div className="se-match-row"><span>{isCandidate ? 'EXPERIENCE ALIGNMENT' : 'SKILL ALIGNMENT'}</span><div className="se-match-track"><i /></div><b>88%</b></div>
            <div className="se-preview-tags"><span>React</span><span>Design systems</span><span>Mentorship</span><span>+ 6 more</span></div>
          </div>
          <div className="se-preview-lower"><div><span className="se-overline">A STRENGTH TO BUILD ON</span><p><Check size={13} /> Systems thinking</p></div><div><span className="se-overline">A GOOD NEXT STEP</span><p><ArrowRight size={13} /> Product architecture</p></div></div>
        </div>
      </div>
      <div className="se-preview-footer"><span><span className="se-preview-pulse" /> SEMANTIC MATCHING ACTIVE</span><span>DEMO DATA · NOT A REAL PROFILE</span></div>
    </div>
  );
}

export default function Home() {
  const pageRef = useRef<HTMLElement>(null);
  const heroButtonRef = useRef<HTMLAnchorElement>(null);
  const [audience, setAudience] = useState<Audience>('candidate');

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let removeMagnetic = () => {};
    const context = gsap.context(() => {
      if (!reducedMotion) {
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
        intro.from('.se-nav', { y: -24, opacity: 0, duration: 0.6 })
          .from('.se-hero-eyebrow, .se-hero-copy', { y: 16, opacity: 0, duration: 0.55, stagger: 0.12 }, '-=0.2')
          .from('.se-headline-line', { yPercent: 110, rotate: 2, duration: 0.9, stagger: 0.13 }, '-=0.45')
          .from('.se-hero-actions', { y: 16, opacity: 0, duration: 0.55 }, '-=0.3')
          .from('.se-hero-product', { x: 60, opacity: 0, scale: 0.96, duration: 1, ease: 'power3.out' }, '-=0.8');

        gsap.to('.se-hero-orbit', { rotate: 360, ease: 'none', scrollTrigger: { trigger: '.se-hero', start: 'top top', end: 'bottom top', scrub: 1.2 } });
        gsap.from('.se-capability', { y: 42, opacity: 0, duration: 0.7, stagger: 0.13, ease: 'power3.out', scrollTrigger: { trigger: '.se-capabilities', start: 'top 75%', once: true } });
        gsap.from('.se-workflow-step', { x: -28, opacity: 0, duration: 0.65, stagger: 0.14, ease: 'power3.out', scrollTrigger: { trigger: '.se-workflow', start: 'top 72%', once: true } });

        if (heroButtonRef.current) {
          const button = heroButtonRef.current;
          const moveX = gsap.quickTo(button, 'x', { duration: 0.35, ease: 'power3.out' });
          const moveY = gsap.quickTo(button, 'y', { duration: 0.35, ease: 'power3.out' });
          const move = (event: MouseEvent) => {
            const rect = button.getBoundingClientRect();
            moveX((event.clientX - rect.left - rect.width / 2) * 0.12);
            moveY((event.clientY - rect.top - rect.height / 2) * 0.12);
          };
          const reset = () => { moveX(0); moveY(0); };
          button.addEventListener('mousemove', move);
          button.addEventListener('mouseleave', reset);
          removeMagnetic = () => { button.removeEventListener('mousemove', move); button.removeEventListener('mouseleave', reset); };
        }
      }
    }, root);

    let observer: IntersectionObserver | undefined;
    if (!reducedMotion && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('se-is-visible'); observer?.unobserve(entry.target); }
      }), { threshold: 0.16, rootMargin: '0px 0px -8% 0px' });
      root.querySelectorAll('.se-reveal').forEach((element) => observer?.observe(element));
    } else root.querySelectorAll('.se-reveal').forEach((element) => element.classList.add('se-is-visible'));

    return () => { removeMagnetic(); observer?.disconnect(); context.revert(); };
  }, []);

  return (
    <main ref={pageRef} className="se-home">
      <div className="se-scroll-indicator" aria-hidden="true"><span /></div>
      <div className="se-hero-wrap">
        <header className="se-nav">
          <Wordmark />
          <nav aria-label="Main navigation"><a href="#why-skill-engine">Why Skill Engine</a><a href="#how-it-works">How it works</a><Link href="/market">Explore the market</Link></nav>
          <div className="se-nav-actions"><Link href="/login" className="se-login">Log in</Link><Link href="/analyze" className="se-nav-cta">Analyze your skills <ArrowUpRight size={15} /></Link></div>
        </header>

        <section className="se-hero">
          <div className="se-hero-grid" aria-hidden="true" />
          <div className="se-hero-orbit" aria-hidden="true"><span /><i /></div>
          <div className="se-hero-copy-block">
            <p className="se-hero-eyebrow"><span className="se-pulse" /> A clearer signal in a noisy job market</p>
            <h1><span className="se-headline-line">Your skills</span><span className="se-headline-line">have a <em>next.</em></span></h1>
            <p className="se-hero-copy">See what you bring, find where it fits, and choose your next move with a little more clarity.</p>
            <div className="se-hero-actions"><Link ref={heroButtonRef} href="/analyze" className="se-primary-cta">Map your skills <ArrowUpRight size={17} /></Link><a href="#how-it-works" className="se-secondary-cta">See how it works <ArrowDown size={15} /></a></div>
            <div className="se-hero-proof"><span className="se-proof-mark"><Sparkles size={15} /></span><span>Made for real experience.<br /><b>Built for what comes next.</b></span></div>
          </div>

          <div className="se-hero-product">
            <div className="se-product-annotation"><span>FIG. 01</span><i /> EXPERIENCE, IN CONTEXT</div>
            <div className="se-audience-switch" role="tablist" aria-label="Preview the product by role">
              <button id="candidate-preview-tab" type="button" role="tab" aria-controls="product-preview" aria-selected={audience === 'candidate'} className={audience === 'candidate' ? 'active' : ''} onClick={() => setAudience('candidate')}>I’m exploring</button>
              <button id="hiring-preview-tab" type="button" role="tab" aria-controls="product-preview" aria-selected={audience === 'hiring'} className={audience === 'hiring' ? 'active' : ''} onClick={() => setAudience('hiring')}>I’m hiring</button>
            </div>
            <MatchPreview audience={audience} />
            <div className="se-product-footnote"><span>SKILL ENGINE / INTERACTIVE PREVIEW</span><span>01 — 03</span></div>
          </div>
          <div className="se-hero-index"><span>01</span><i /> CAREER INTELLIGENCE, HUMAN FIRST</div>
        </section>
      </div>

      <section id="why-skill-engine" className="se-capabilities">
        <div className="se-section-intro se-reveal"><p className="se-section-label">A BETTER WAY TO SEE THE FIT <span>— 01 / 03</span></p><h2>More than a list<br />of <em>keywords.</em></h2><p className="se-intro-copy">Work is more than the words on a resume. Skill Engine helps bring the full picture into focus.</p></div>
        <div className="se-capability-list">
          {capabilities.map(({ icon: Icon, code, title, text }) => <article className="se-capability" key={code}><div className="se-capability-icon"><Icon size={19} strokeWidth={1.6} /></div><div className="se-capability-copy"><span>{code} / A CLEARER VIEW</span><h3>{title}</h3><p>{text}</p></div><ArrowUpRight size={18} className="se-capability-arrow" /></article>)}
        </div>
      </section>

      <section className="se-insight">
        <div className="se-insight-grid" aria-hidden="true" />
        <div className="se-insight-map se-reveal"><SkillMap /></div>
        <div className="se-insight-copy se-reveal"><p className="se-section-label">THE DETAIL THAT CHANGES EVERYTHING <span>— 02 / 03</span></p><h2>Context is<br />your <em>superpower.</em></h2><p>A job title rarely tells your whole story. Skill Engine connects what you’ve done to the strengths underneath, then helps you spot where those strengths can take you.</p><Link href="/market" className="se-inline-link">Explore the skill landscape <ArrowRight size={16} /></Link><div className="se-insight-foot"><span>SKILL RELATIONSHIPS, NOT JUST LABELS</span><span>MODEL / 01.04</span></div></div>
      </section>

      <section id="how-it-works" className="se-workflow">
        <div className="se-workflow-heading se-reveal"><p className="se-section-label">FROM EXPERIENCE TO POSSIBILITY <span>— 03 / 03</span></p><h2>Start where<br />you <em>are.</em></h2><p>No perfect profile required. Just a useful first step.</p></div>
        <div className="se-workflow-steps">
          {[{ icon: Upload, title: 'Bring your experience', body: 'Upload a resume or start with a few skills. Your story can begin anywhere.' }, { icon: Network, title: 'See the connections', body: 'Explore strengths, related skills, and roles that value the experience you have.' }, { icon: Sparkles, title: 'Choose what’s next', body: 'Use clearer context to decide what to learn, where to look, or how to grow.' }].map(({ icon: Icon, title, body }, index) => <article className="se-workflow-step" key={title}><span className="se-step-number">0{index + 1}</span><div className="se-step-icon"><Icon size={20} /></div><h3>{title}</h3><p>{body}</p><span className="se-step-rule" /></article>)}
        </div>
      </section>

      <section className="se-final-cta"><div className="se-final-noise" aria-hidden="true" /><div className="se-final-copy se-reveal"><p className="se-section-label">YOUR NEXT MOVE STARTS HERE</p><h2>Make room<br />for <em>what’s next.</em></h2><p>A clearer picture of your skills is a good place to begin.</p><Link href="/analyze" className="se-primary-cta">Start your skill map <ArrowUpRight size={17} /></Link></div><div className="se-final-graphic" aria-hidden="true"><div /><div /><div /></div></section>

      <footer className="se-footer"><Wordmark /><span>CAREER CLARITY, IN CONTEXT.</span><span>© {new Date().getFullYear()} SKILL ENGINE</span><Link href="/login">Your account <ChevronRight size={13} /></Link></footer>
    </main>
  );
}
