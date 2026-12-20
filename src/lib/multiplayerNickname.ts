const NICKNAME_KEY = "semantle.multiplayer.nickname";

export function getLastMultiplayerNickname(): string {
  try {
    return (localStorage.getItem(NICKNAME_KEY) ?? "").slice(0, 20);
  } catch {
    return "";
  }
}

export function saveMultiplayerNickname(nickname: string): void {
  try {
    localStorage.setItem(NICKNAME_KEY, nickname.trim());
  } catch {
    // Private browsing or disabled storage must not prevent joining a room.
  }
}
