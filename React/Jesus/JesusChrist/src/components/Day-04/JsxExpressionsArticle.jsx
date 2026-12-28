const JsxExpressionsArticle = () => {
  const title = "Catherine";
  const year = 2020;
  const isActive = true;

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap gap-2 text-xs">
        <span className="rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-700">
          title: {title}
        </span>
        <span className="rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-700">
          year: {year}
        </span>
        <span className="rounded-full bg-amber-50 px-3 py-1 font-semibold text-amber-700">
          isActive: {String(isActive)}
        </span>
      </div>
      <div>
        <h2 className="mb-3 text-xl font-bold text-slate-800">
          The Importance of Hard Work
        </h2>
        <p className="leading-relaxed text-slate-600">
          Hard work is one of the most important {title} qualities in
          everyone&apos;s life. It plays a major role in achieving {title} our
          dreams and goals. Every person wants to become {year}successful, but
          success does not come easily. We need to put in continuous effort,
          stay focused and be patient. Sometimes{year} we may face problems,
          challenges and failures, but we should not lose hope. Instead, we
          should learn from our mistakes and try again. Hard work {year}teaches
          us discipline, responsibility and time management. It also helps us
          improve our knowledge, skills and confidence. We should always use our
          time wisely and focus on our future. We should not compare ourselves
          with others because everyone has a different journey. Small steps can
          lead to big achievements. Even if progress is slow, we should never
          stop learning. Consistency is more important than doing something
          perfectly in one day. We should believe in ourselves and trust our
          abilities. With hard work, dedication, patience and a positive
          attitude, we can achieve our dreams and build a better future. Success
          is not only about reaching our destination; it is also about learning
          and growing throughout the journey.
        </p>
      </div>
    </section>
  );
};

export default JsxExpressionsArticle;
