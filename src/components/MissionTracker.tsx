import { CalendarDays, ListChecks } from "lucide-react";
import { dailyMissions, weeklyMissions } from "../data/chapterConfig";

export function MissionTracker() {
  return (
    <section className="rounded-lg border border-black/10 bg-white p-4">
      <div className="flex items-center gap-2 font-bold text-pehchaan-ink">
        <ListChecks className="h-5 w-5 text-pehchaan-leaf" aria-hidden />
        Mission Tracker
      </div>
      <div className="mt-4 grid gap-3">
        <article className="rounded-lg bg-pehchaan-mint p-3">
          <div className="flex items-center gap-2 text-sm font-bold text-pehchaan-ink">
            <CalendarDays className="h-4 w-4" aria-hidden />
            Today
          </div>
          <p className="mt-1 text-sm text-slate-700">{dailyMissions[0].description}</p>
          <p className="mt-2 text-xs font-bold text-pehchaan-leaf">{dailyMissions[0].reward}</p>
        </article>
        <article className="rounded-lg bg-sky-50 p-3">
          <div className="text-sm font-bold text-pehchaan-ink">{weeklyMissions[0].title}</div>
          <p className="mt-1 text-sm text-slate-700">{weeklyMissions[0].description}</p>
          <p className="mt-2 text-xs font-bold text-pehchaan-sky">{weeklyMissions[0].reward}</p>
        </article>
      </div>
    </section>
  );
}
