// Client-supplied FAQ copy. Two answers arrived cut off mid-sentence and were
// completed here, pending client confirmation: "whatIs" (ends "students.")
// and "coverage" (ends "stated.").
//
// Each page picks the questions that suit it, so an answer is edited once.
import type { Faq, FaqId } from "./types";

export const faqs: Record<FaqId, Faq> = {
  whatIs: {
    question: "What is The Crockett Foundation?",
    answer:
      "The Crockett Foundation is a nonprofit organization dedicated to expanding educational opportunities and promoting global citizenship. Through financial assistance and educational initiatives, we aim to make international learning experiences more accessible to underserved students.",
  },
  location: {
    question: "Where does The Crockett Foundation operate?",
    answer:
      "The Crockett Foundation is based in Washington, D.C., and supports students pursuing international educational opportunities.",
  },
  eligibility: {
    question: "Who is eligible to apply?",
    answer:
      "Applicants must be currently enrolled college students who demonstrate financial need and meet the scholarship's eligibility requirements. Preference may be given to students who qualify for federal Pell Grants.",
  },
  graduate: {
    question: "Can graduate students apply?",
    answer: "Yes, graduate students who demonstrate financial need are eligible to apply!",
  },
  fee: {
    question: "Is there an application fee?",
    answer:
      "No. There is no fee to submit an application for any of the programs provided by The Crockett Foundation.",
  },
  acceptance: {
    question:
      "Can I apply for a scholarship if I haven’t received an acceptance letter to the program?",
    answer:
      "No. The acceptance letter to the study abroad program is required upon applying to the scholarship.",
  },
  coverage: {
    question: "Does the scholarship cover tuition, housing, or meals?",
    answer:
      "At this time, the scholarship only focuses on reducing the financial burden of international airfare. Students are responsible for other program-related expenses unless otherwise stated.",
  },
  countries: {
    question: "What countries are eligible?",
    answer:
      "The foundation supports international educational experiences across regions including Latin America, the Middle East and North Africa, Sub-Saharan Africa, South Asia, and East Asia. Specific destinations may depend on the scholarship cycle.",
  },
};
