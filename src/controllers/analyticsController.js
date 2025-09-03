import Question from "../models/Question.js";
import Answer from "../models/Answer.js";

export const myAnalytics = async (req, res) => {
  const [qCount, aCount] = await Promise.all([
    Question.countDocuments({ owner: req.user.id }),
    Answer.countDocuments({ owner: req.user.id })
  ]);
  res.json({
    weekly: { answers: Math.min(aCount, 10), comments: 3, accepted: 1 },
    topTags: [{ tag:"ai", percent:38 }, { tag:"security", percent:27 }, { tag:"nodejs", percent:19 }],
    totals: { questions: qCount, answers: aCount }
  });
};
