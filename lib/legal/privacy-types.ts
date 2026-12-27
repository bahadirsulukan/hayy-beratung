// Aufbau der Datenschutzerklärung, gemeinsam für alle Sprachfassungen.

export type Section = { title: string; paragraphs?: string[]; list?: string[]; after?: string[] };
export type Chapter = { title: string; sections: Section[] };
