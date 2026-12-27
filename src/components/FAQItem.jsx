
import React, {
  useState,
  useId,
} from "react";

import { ChevronDown } from "lucide-react";

/* FAQ ACCORDION ITEM */

const FAQItem = ({ q, a }) => {

  const [open, setOpen] = useState(false);

  const faqId = useId();
  const questionId = `faq-question-${faqId}`;
  const answerId = `faq-answer-${faqId}`;

  return (
    <div className="ae-card rounded-xl overflow-hidden">

      {/* FAQ QUESTION */}

      <h3>
        <button
          id={questionId}
          type="button"
          onClick={() =>
            setOpen((previous) => !previous)
          }
          aria-expanded={open}
          aria-controls={answerId}
          className="w-full flex items-center justify-between gap-4 p-5 text-left"
        >

          <span className="font-bold text-sm md:text-base">
            {q}
          </span>

          <ChevronDown
            size={18}
            aria-hidden="true"
            className={`ae-text-orange shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
              open ? "rotate-180" : ""
            }`}
          />

        </button>
      </h3>

      {/* FAQ ANSWER */}

      <div
        id={answerId}
        hidden={!open}
        className="px-5 pb-5 text-sm ae-text-steel leading-relaxed"
      >
        {a}
      </div>

    </div>
  );
};

export default FAQItem;
