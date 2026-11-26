import { AiChat } from "@/components/learn/ai-chat";
import { LearnFrame } from "@/components/learn/learn-frame";

const answers = [
  ["How do I unlock the next lesson?", "Watch the lesson, then answer every quick-check question correctly. You can retry as often as you like."],
  ["How do I get a certificate?", "Finish every lesson of the course, then pass its final project. Your certificate appears in My learning."],
  ["How is the final project checked?", "You submit your code and the AI checks it against each listed requirement, then tells you what is missing."],
  ["Who can see my chats?", "The class discussion is visible to everyone in the course. The AI tutor and this help chat are private and stay in this browser."],
  ["Someone posted a rude message. What can I do?", "Press Report on the message. An admin reviews every report and removes messages that break the rules."],
] as const;

export function HelpPage() {
  return (
    <LearnFrame portal>
      <section className="learn-band learn-band--slim">
        <div className="site-container">
          <p className="site-kicker"><span /> HELP</p>
          <h1 className="site-display">How can we help?</h1>
          <p className="learn-band__lead">Read the quick answers or ask the help assistant about anything in the portal.</p>
        </div>
      </section>
      <section className="learn-section">
        <div className="site-container help-grid">
          <div className="help-answers">
            <h2 className="site-display learn-heading">Quick answers</h2>
            <dl>
              {answers.map(([question, answer]) => (
                <div key={question}><dt>{question}</dt><dd>{answer}</dd></div>
              ))}
            </dl>
          </div>
          <AiChat
            scope="help"
            request={{ kind: "help" }}
            title="NEURA Help assistant"
            intro="Ask me how anything in the learning portal works."
            suggestions={["How do I earn a certificate?", "How does the playground work?", "What are the discussion rules?"]}
            autoFocus
          />
        </div>
      </section>
    </LearnFrame>
  );
}
