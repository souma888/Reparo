import { motion } from "motion/react";
import { Reveal } from "./MotionPrimitives";
import { ApplianceDrawing } from "./ApplianceDrawing";
import { Icon } from "./Icon";
import { appliances } from "../diagnostics";
import { questions } from "../content";
export function Landing({ onStart }: { onStart: (id?: string) => void }) {
  return (
    <>
      <section className="home-hero section" id="camera">
        <Reveal className="home-hero-copy">
          <p className="eyebrow">
            <span className="status-dot" /> YOUR HOME APPLIANCE REPAIR GUIDE
          </p>
          <h1>
            Show the problem.
            <br />
            <em>Find your next step.</em>
          </h1>
          <p className="hero-description">
            A washer that won’t start. A fridge door that won’t close. Show us
            your appliance, tell us what is happening, and work through a
            supported repair, one step at a time.
          </p>
          <div className="hero-actions">
            <a className="button dark" href="/scan">
              <Icon name="camera" size={20} /> Start a repair{" "}
              <Icon name="arrow" size={18} />
            </a>
            <button className="text-button" onClick={() => onStart()}>
              Start without a camera <Icon name="arrow" size={18} />
            </button>
          </div>
          <div className="hero-reassurance">
            <Icon name="shield" size={18} />
            <span>Safety first. No guesswork disguised as certainty.</span>
          </div>
        </Reveal>
        <Reveal className="hero-visual" delay={0.12}>
          <div className="visual-caption">
            <span>THE EVERYDAY, SEEN DIFFERENTLY</span>
            <Icon name="viewfinder" size={18} />
          </div>
          <div className="hero-object">
            <div className="object-grid" aria-hidden="true" />
            <ApplianceDrawing />
            <span className="object-corner corner-tl" />
            <span className="object-corner corner-br" />
            <div className="object-label">
              <span className="status-dot" /> A clearer view starts here.
            </div>
          </div>
          <div className="visual-footer">
            <Icon name="camera" size={18} />
            <span>Your camera stays off until you open it.</span>
            <span className="visual-index">01—09</span>
          </div>
        </Reveal>
      </section>
      <div className="trust-strip section">
        <span>
          <Icon name="camera" />
          Camera or photo
        </span>
        <span>
          <Icon name="shield" />
          Safety before solutions
        </span>
        <span>
          <Icon name="bookmark" />
          Your own care history
        </span>
      </div>
      <section className="section home-appliances" id="appliances">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">01 / START WITH WHAT YOU HAVE</p>
            <h2>
              Everyday essentials.
              <br />
              <em>A little more understood.</em>
            </h2>
          </div>
          <p>
            From the laundry room to the kitchen counter. Choose an appliance to
            begin with what you already know.
          </p>
        </Reveal>
        <div className="appliance-grid">
          {appliances.map((item, i) => (
            <motion.button
              key={item.id}
              className="appliance-card"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              onClick={() => onStart(item.id)}
            >
              <div className="appliance-card-top">
                <span className="card-number">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Icon name="arrow" size={18} className="card-arrow" />
              </div>
              <Icon name={item.icon} size={44} />
              <span className="card-copy">
                <strong>{item.name}</strong>
                <span>{item.description}</span>
              </span>
            </motion.button>
          ))}
        </div>
        <p className="coverage-note">
          <Icon name="info" size={16} /> Exterior observations and supported
          owner-level tasks. Internal, gas, microwave and refrigerant repairs
          need a specialist.
        </p>
      </section>
      <section className="how-section section" id="how-it-works">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">02 / FROM UNCERTAINTY TO A NEXT STEP</p>
            <h2>
              Simple by design.
              <br />
              <em>Careful by nature.</em>
            </h2>
          </div>
          <a href="/scan" className="text-button">
            Step into the repair studio <Icon name="arrow" size={18} />
          </a>
        </Reveal>
        <div className="journey-grid">
          {[
            {
              icon: "viewfinder",
              title: "Show us what you see.",
              text: "Open your camera or add an exterior photo. Keep private details and people out of frame.",
            },
            {
              icon: "shield",
              title: "Take a moment for safety.",
              text: "Confirm the appliance and any warning signs. If there’s a hazard or uncertainty, troubleshooting stops.",
            },
            {
              icon: "spark",
              title: "Find a useful next step.",
              text: "Explore observations, supported external guides, or a clear summary to take to a technician.",
            },
          ].map((item, i) => (
            <Reveal className="journey-card" key={item.title} delay={i * 0.07}>
              <div className="journey-top">
                <Icon name={item.icon as "viewfinder" | "shield" | "spark"} />
                <span>0{i + 1}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section care-hub">
        <Reveal className="care-hub-heading">
          <p className="eyebrow">03 / A HOME FOR YOUR APPLIANCES</p>
          <h2>
            A little history.
            <br />
            <em>A lot less starting over.</em>
          </h2>
          <p>
            Model numbers, care dates, past symptoms, and the documents you
            always need at the wrong moment. Give them a place of their own.
          </p>
          <a className="button dark" href="/app">
            Open my workspace <Icon name="arrow" size={18} />
          </a>
        </Reveal>
        <div className="hub-links">
          {[
            {
              icon: "washer",
              title: "Your appliances",
              copy: "Model details, warranty dates and private receipt storage.",
              url: "/app?view=appliances",
            },
            {
              icon: "bookmark",
              title: "Your care history",
              copy: "Keep useful observations and spot recurring issues.",
              url: "/app?view=history",
            },
            {
              icon: "book",
              title: "A little more know-how",
              copy: "Search your manuals, look up codes and compare repair costs.",
              url: "/app?view=library",
            },
          ].map((item) => (
            <a key={item.url} href={item.url}>
              <span className="hub-icon">
                <Icon name={item.icon as "washer" | "bookmark" | "book"} />
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </div>
              <Icon name="arrow" size={18} />
            </a>
          ))}
        </div>
      </section>
      <section className="section safety-section" id="promise">
        <Reveal>
          <div className="safety-seal">
            <Icon name="shield" size={30} />
          </div>
          <p className="eyebrow">OUR FIRST PRINCIPLE</p>
          <h2>
            Good guidance knows
            <br />
            <em>when to stop.</em>
          </h2>
          <p>
            A photo can add context. It can’t prove an appliance is safe. Reparo
            puts warning signs first, keeps uncertainty visible, and leaves
            hazardous work to qualified professionals.
          </p>
          <a href="/#questions" className="text-button">
            Understand the limits <Icon name="arrow" size={18} />
          </a>
        </Reveal>
      </section>
      <section className="section faq" id="questions">
        <Reveal>
          <p className="eyebrow">A FEW THINGS TO KNOW</p>
          <h2>A little more clarity.</h2>
          <p>Thoughtful answers, before you begin.</p>
        </Reveal>
        <div className="faq-list">
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <Icon name="plus" size={20} />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="section closing">
        <Reveal>
          <p className="eyebrow">KEEP WHAT MATTERS</p>
          <h2>
            Before you replace it,
            <br />
            <em>understand it.</em>
          </h2>
        </Reveal>
        <a className="button dark" href="/scan">
          Find your next step <Icon name="arrow" size={20} />
        </a>
      </section>
    </>
  );
}
