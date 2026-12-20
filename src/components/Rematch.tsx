import { roomTicket } from "@/lib/roomTicket";
import { useCallback, useEffect, useRef, useState } from "react";
import { useGame } from "@/context/GameContext";
import { useMultiplayer } from "@/context/MultiplayerContext";
import { supabase } from "@/integrations/supabase/client";
import GameDatePicker from "./GameDatePicker";
import { Button } from "./ui/button";

type Status = { round_no: number; word_date: string; chooser_name: string | null; mine: boolean };

export default function Rematch() {
  const { gameState, enterRound, notifyRematch, rematchRevision } = useMultiplayer();
  const { dailyWords } = useGame();
  const room = gameState.room!;
  const player = gameState.currentPlayer!;
  const [ticket] = useState(() => roomTicket());
  const [status, setStatus] = useState<Status>();
  const [accepted, setAccepted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const sequence = useRef(0);
  const sending = useRef(false);
  const started = !!status && status.round_no > room.round_no;
  const today = new Date().toISOString().slice(0, 10);
  const dates = dailyWords.filter(w => w.date < today && w.date !== room.word_date && w.is_active !== false).map(w => w.date);

  const request = useCallback(async (action: "status" | "claim" | "start", chosen?: string) => {
    if (sending.current) return;
    const id = ++sequence.current;
    sending.current = action !== "status";
    setBusy(sending.current);
    const { data, error } = await supabase.rpc("room_rematch", {
      p_room: room.id, p_player: player.id, p_ticket: ticket,
      p_round: room.round_no, p_action: action, p_date: chosen
    }).single();
    if (sequence.current !== id) return;
    sending.current = false;
    setBusy(false);
    setError(!!error);
    if (!data) return;
    setStatus(data);
    if (action !== "status") notifyRematch();
    if (action === "claim" && data.mine) setAccepted(true);
    if (!data.chooser_name && data.round_no === room.round_no) setAccepted(false);
  }, [room.id, room.round_no, player.id, ticket, notifyRematch]);

  useEffect(() => {
    void request("status");
    // Recover missed broadcasts and release abandoned selections.
    const timer = window.setInterval(() => void request("status"), 5000);
    return () => window.clearInterval(timer);
  }, [request, rematchRevision]);

  useEffect(() => {
    if (accepted && started && status) enterRound(status.round_no, status.word_date);
  }, [accepted, started, status, enterRound]);

  return <div className="flex flex-col items-center gap-3" aria-live="polite" dir="rtl">
    {error && <p role="alert">לא הצלחנו לעדכן את המשחק. ננסה שוב בעוד כמה שניות.</p>}
    {started || (status?.chooser_name && !status.mine) ? (
      accepted ? <p>מחכים לבחירת היום של {status?.chooser_name}…</p> :
      <>
        <p>{started ? "משחק נוסף התחיל בחדר." : `${status?.chooser_name} רוצה לשחק שוב.`} להמשיך למשחק נוסף?</p>
        <Button onClick={() => { setAccepted(true); if (!started) void request("status"); }}>כן, נמשיך</Button>
      </>
    ) : status?.mine ? (
      <>
        <p>הבחירה שלך! בחירת יום תתחיל מיד את המשחק. יש לך שתי דקות לבחור.</p>
        <GameDatePicker dates={dates} value="" onChange={day => request("start", day)} disabled={busy || !dates.length} />
        <div className="flex flex-wrap justify-center gap-2">
          <Button variant="outline" disabled={busy || !dates.length}
            onClick={() => request("start", dates[Math.floor(Math.random() * dates.length)])}>יום אקראי</Button>
        </div>
        {!dates.length && <p>אין כרגע ימים נוספים זמינים.</p>}
      </>
    ) : <Button disabled={busy} onClick={() => request("claim")}>המשך למשחק נוסף</Button>}
  </div>;
}
