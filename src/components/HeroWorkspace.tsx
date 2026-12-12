import { useRef, type MouseEvent, type ReactNode } from "react";
import {
  Atom,
  Braces,
  BrainCircuit,
  Coffee,
  FileCode2,
  GitBranch,
  Terminal,
  CheckCircle2,
} from "lucide-react";

interface FloatingTechCard {
  name: string;
  meta: string;
  icon: ReactNode;
  slotClass: string;
}

const floatingCards: FloatingTechCard[] = [
  {
    name: "React",
    meta: "UI Architecture",
    icon: <Atom size={17} aria-hidden="true" />,
    slotClass: "tech-card-react",
  },
  {
    name: "AI / ML",
    meta: "Intelligent Models",
    icon: <BrainCircuit size={17} aria-hidden="true" />,
    slotClass: "tech-card-aiml",
  },
  {
    name: "JavaScript",
    meta: "Dynamic Web",
    icon: <Braces size={17} aria-hidden="true" />,
    slotClass: "tech-card-js",
  },
  {
    name: "Python",
    meta: "Automation & AI",
    icon: <FileCode2 size={17} aria-hidden="true" />,
    slotClass: "tech-card-python",
  },
  {
    name: "Java",
    meta: "Core Systems",
    icon: <Coffee size={17} aria-hidden="true" />,
    slotClass: "tech-card-java",
  },
];

const codeLines = [
  {
    num: "01",
    content: (
      <>
        <span className="tok-kw">const</span>{" "}
        <span className="tok-var">developer</span>{" "}
        <span className="tok-op">=</span> {"{"}
      </>
    ),
  },
  {
    num: "02",
    content: (
      <>
        {"  "}
        <span className="tok-prop">name</span>
        <span className="tok-op">:</span>{" "}
        <span className="tok-str">"Jayanth N."</span>,
      </>
    ),
  },
  {
    num: "03",
    content: (
      <>
        {"  "}
        <span className="tok-prop">focus</span>
        <span className="tok-op">:</span> [
        <span className="tok-str">"Full-Stack"</span>,{" "}
        <span className="tok-str">"AI / ML"</span>],
      </>
    ),
  },
  {
    num: "04",
    content: (
      <>
        {"  "}
        <span className="tok-prop">stack</span>
        <span className="tok-op">:</span> [
        <span className="tok-str">"React"</span>,{" "}
        <span className="tok-str">"Python"</span>,{" "}
        <span className="tok-str">"Java"</span>],
      </>
    ),
  },
  {
    num: "05",
    content: (
      <>
        {"  "}
        <span className="tok-prop">build</span>
        <span className="tok-op">:</span>{" "}
        <span className="tok-fn">craftExperience</span>
        <span className="tok-op">(</span>
        <span className="tok-str">"future"</span>
        <span className="tok-op">)</span>,
      </>
    ),
  },
  {
    num: "06",
    content: <>{"};"}</>,
  },
  {
    num: "07",
    active: true,
    content: (
      <>
        <span className="tok-kw">export default</span>{" "}
        <span className="tok-var">developer</span>;
        <span className="editor-cursor" aria-hidden="true" />
      </>
    ),
  },
];

export default function HeroWorkspace() {
  const stageRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();
    const normX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

    stage.style.setProperty("--mx", normX.toFixed(3));
    stage.style.setProperty("--my", normY.toFixed(3));
  };

  const handleMouseLeave = () => {
    const stage = stageRef.current;
    if (!stage) return;

    stage.style.setProperty("--mx", "0");
    stage.style.setProperty("--my", "0");
  };

  return (
    <div
      className="workspace-stage"
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Interactive developer workspace preview"
    >
      <div className="workspace-glow" aria-hidden="true" />
      <div className="workspace-ring" aria-hidden="true" />

      <div className="workspace-editor">
        <div className="editor-topbar">
          <div className="editor-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <div className="editor-tab">
            <Terminal size={12} aria-hidden="true" />
            <span>developer.config.ts</span>
          </div>

          <div className="editor-live">
            <span className="editor-live-dot" />
            READY
          </div>
        </div>

        <div className="editor-body" role="presentation">
          {codeLines.map((line, index) => (
            <div
              key={line.num}
              className={`editor-line${line.active ? " is-active" : ""}`}
              style={{ animationDelay: `${0.15 + index * 0.08}s` }}
            >
              <span className="line-num">{line.num}</span>
              <code className="line-code">{line.content}</code>
            </div>
          ))}
        </div>

        <div className="editor-statusbar">
          <span className="status-branch">
            <GitBranch size={12} aria-hidden="true" />
            main
          </span>
          <span className="status-ok">
            <CheckCircle2 size={12} aria-hidden="true" />
            0 errors · TypeScript
          </span>
        </div>
      </div>

      <div className="floating-tech-layer">
        {floatingCards.map((card) => (
          <div className={`floating-tech-card ${card.slotClass}`} key={card.name}>
            <span className="floating-tech-icon">{card.icon}</span>
            <div className="floating-tech-info">
              <span className="floating-tech-name">{card.name}</span>
              <span className="floating-tech-meta">{card.meta}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
