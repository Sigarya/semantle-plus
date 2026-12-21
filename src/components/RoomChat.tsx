import { useEffect, useRef, useState, type FormEvent } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { MessageCircle, Send } from "lucide-react";
import { useMultiplayer } from "@/context/MultiplayerContext";
import { roomTicket } from "@/lib/roomTicket";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export default function RoomChat() {
  const { gameState, roomChat } = useMultiplayer();
  const roomId = gameState.room!.id;
  const playerId = gameState.currentPlayer!.id;
  const client = useQueryClient();
  const queryKey = ["room-chat", roomId, playerId];
  const { data: messages = [], isError, isPending } = useQuery({
    queryKey,
    queryFn: () => roomChat(),
    gcTime: 0,
    retry: 1,
    refetchInterval: 30000,
  });
  const [open, setOpen] = useState(false);
  const [lastRead, setLastRead] = useState(0);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const requestId = useRef<string>();
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const latest = messages.at(-1)?.id ?? 0;
  const unread = messages.filter(m => m.id > lastRead && m.player_id !== playerId).length;

  useEffect(() => {
    if (open && log.current) {
      log.current.scrollTop = log.current.scrollHeight;
      setLastRead(latest);
    }
  }, [open, latest]);

  async function send(event: FormEvent) {
    event.preventDefault();
    const body = draft.trim();
    if (sending || !body) return;
    setSending(true);
    setFailed(false);
    requestId.current ??= roomTicket();
    try {
      const updated = await roomChat({ id: requestId.current, body });
      await client.cancelQueries({ queryKey });
      client.setQueryData(queryKey, (current: typeof updated | undefined) =>
        (current?.at(-1)?.id ?? 0) > (updated.at(-1)?.id ?? 0) ? current : updated);
      requestId.current = undefined;
      setDraft("");
      input.current?.focus({ preventScroll: true });
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  }

  return <>
    <Button variant="outline" size="sm" className="gap-2" aria-expanded={open}
      aria-controls="room-chat" onClick={() => setOpen(!open)}>
      <MessageCircle size={16} aria-hidden="true" />
      צ׳אט
      {!open && unread > 0 && <span className="rounded-full bg-primary px-2 text-primary-foreground"
        aria-label={`${unread} הודעות שלא נקראו`}>{unread}</span>}
    </Button>
    {open && <section id="room-chat" aria-label="צ׳אט בחדר" dir="rtl"
      className="mt-1 w-full min-w-0 rounded-lg border bg-background p-3 text-start text-foreground">
      <div role="log" ref={log} aria-label="הודעות" className="max-h-[30dvh] space-y-2 overflow-y-auto overscroll-contain">
        {messages.length === 0 && !isError && <p className="py-3 text-center text-muted-foreground">
          {isPending ? "טוען הודעות…" : "כאן אפשר לדבר עם החברים בחדר"}
        </p>}
        {messages.map(message => {
          const own = message.player_id === playerId;
          return <div key={message.id} className={`w-fit max-w-[88%] rounded-xl px-3 py-2 [overflow-wrap:anywhere] ${own ? "bg-primary/10" : "ms-auto bg-muted"}`}>
            <div className="flex items-center gap-3 text-xs">
              <bdi className="font-semibold">{message.nickname}{own && " (אני)"}</bdi>
              <time dateTime={message.sent_at} className="text-muted-foreground" dir="ltr">
                {new Date(message.sent_at).toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit" })}
              </time>
            </div>
            <p dir="auto" className="mt-1 whitespace-pre-wrap">{message.body}</p>
          </div>;
        })}
      </div>
      {isError && <p role="alert">החיבור לצ׳אט נכשל. ננסה שוב אוטומטית.</p>}
      {failed && <p role="alert">השליחה נכשלה. אפשר לשלוח שוב.</p>}
      <form onSubmit={send} className="mt-3 flex items-center gap-2">
        <Input ref={input} aria-label="הודעה לחדר" placeholder="כתבו הודעה…" autoComplete="off"
          className="min-w-0" value={draft} maxLength={500} readOnly={sending}
          onChange={event => {
            setDraft(event.target.value);
            setFailed(false);
            requestId.current = undefined;
          }} />
        <Button aria-label="שליחת הודעה" type="submit" size="icon" className="shrink-0"
          disabled={!draft.trim() || sending}><Send className="-scale-x-100" /></Button>
      </form>
    </section>}
  </>;
}
