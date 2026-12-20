import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Lightbulb } from "lucide-react";
import { useGame } from "@/context/GameContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "./ui/button";

export default function GameHints({ date }: { date: string }) {
  const { dailyWords } = useGame();
  const [shown, setShown] = useState(0);
  const cached = dailyWords.find(day => day.date === date)?.hints;
  // The archive can exceed the row limit of the initial daily_words query.
  const { data } = useQuery({
    queryKey: ["daily-hints", date],
    enabled: !!date && cached?.length !== 4,
    staleTime: 60_000,
    queryFn: async () => {
      const { data, error } = await supabase.from("daily_words")
        .select("hints").eq("date", date).maybeSingle();
      if (error) throw error;
      return data?.hints ?? [];
    },
  });
  const hints = cached?.length === 4 ? cached : data;
  if (hints?.length !== 4 || !hints.every(hint => hint?.trim())) return null;

  return (
    <section dir="rtl" aria-label="רמזים" className="mt-3 space-y-2 text-sm">
      <ol aria-live="polite" className="space-y-1">
        {hints.slice(0, shown).map((hint, i) => (
          <li key={i} className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2">
            <span className="font-bold text-muted-foreground">{i + 1}</span>
            {hint}
          </li>
        ))}
      </ol>
      {shown < 4 && (
        <Button type="button" variant="outline" size="sm" className="gap-2"
          onClick={() => setShown(n => Math.min(4, n + 1))}>
          <Lightbulb size={16} aria-hidden="true" />
          {shown ? "רמז נוסף" : "קבלת רמז"} ({shown + 1} מתוך 4)
        </Button>
      )}
    </section>
  );
}
