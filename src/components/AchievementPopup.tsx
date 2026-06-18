import { Award } from "lucide-react";
import { fractionChapter } from "../data/chapterConfig";

export function AchievementPopup() {
  return (
    <section className="rounded-lg border border-black/10 bg-white p-4">
      <div className="flex items-center gap-2 font-bold text-pehchaan-ink">
        <Award className="h-5 w-5 text-pehchaan-mango" aria-hidden />
        Achievements
      </div>
      <div className="mt-3 grid gap-2">
        {fractionChapter.achievements.map((achievement) => (
          <article key={achievement.id} className="rounded-lg bg-slate-50 p-3">
            <h3 className="text-sm font-bold text-pehchaan-ink">{achievement.title}</h3>
            <p className="mt-1 text-xs text-slate-600">{achievement.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
