export interface ActionDraft { note: string; action: string; owner: string; done: boolean }
export function draftActions(notes: string): ActionDraft[];
