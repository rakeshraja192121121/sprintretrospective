/** Convert one retrospective note per line into a reviewable action draft. */
export function draftActions(notes) {
  const seen = new Set();
  return notes.split(/\r?\n/).map(line => line.trim().replace(/^[-*•]\s+/, "").trim())
    .filter(line => {
      const key = line.toLowerCase();
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map(note => ({ note, action: "", owner: "", done: false }));
}
