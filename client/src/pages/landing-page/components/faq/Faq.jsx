import { useState } from "react";
import * as S from "./Faq.styles";

const faqItems = [
  {
    question: "Is Showcials free to use?",
    answer: "Yes — Showcials is free for everyone. Track your watchlist, write reviews, follow friends, and explore the feed at no cost. A Pro tier with advanced stats and profile customisation is coming soon.",
  },
  {
    question: "Is this like Letterboxd but for TV?",
    answer: "That's a fair starting point — but Showcials is built specifically around the social side of television. Episode-level reviews, show recommendations to specific friends, and a feed built around what people in your network are actually watching right now.",
  },
  {
    question: "Can I import my watch history?",
    answer: "Import from Letterboxd, Trakt, and a growing list of other services is on the roadmap. For now, you can bulk-add shows manually — it's faster than it sounds, and you can mark whole seasons at once.",
  },
  {
    question: "What kind of shows can I track?",
    answer: "Scripted drama to reality, anime, documentaries, miniseries, limited series — if it aired on a screen, it's probably in the database. We also track specials and standalone episodes.",
  },
  {
    question: "How is my data handled?",
    answer: "Your watch history and reviews are yours. We don't sell data, serve ads, or use your activity to train models. Showcials is funded by subscriptions, not surveillance.",
  },
  {
    question: "Is there a mobile app?",
    answer: "The web app is fully responsive and works well on mobile. Native iOS and Android apps are in development and will be available later this year. Sign up and we'll notify you when they launch.",
  },
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <S.FaqSection id="faq" style={{ borderTop: "none" }}>
      <div style={{ animation: "fadeInUp 0.7s both" }}>
        <S.SectionEyebrow>FAQ</S.SectionEyebrow>
        <S.SectionHeading>
          Questions people<br /><em>actually ask</em>
        </S.SectionHeading>
      </div>

      <S.FaqGrid>
        {faqItems.map((item, index) => (
          <S.FaqItem
            key={index}
            $open={openIndex === index}
            $delay
            index={index}
            onClick={() => handleToggle(index)}
          >
            <S.FaqQuestion>
              <S.FaqQuestionText>{item.question}</S.FaqQuestionText>
              <S.FaqToggle $open={openIndex === index}>
                <span className="ms">add</span>
              </S.FaqToggle>
            </S.FaqQuestion>
            <S.FaqAnswer $open={openIndex === index}>
              {item.answer}
            </S.FaqAnswer>
          </S.FaqItem>
        ))}
      </S.FaqGrid>
    </S.FaqSection>
  );
};

export default Faq;
