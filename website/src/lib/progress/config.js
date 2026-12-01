export const PROGRESS_KEY = 'dotnet-learn:v1:progress';
export const PROGRESS_EVENT = 'dotnet-learn:progress-changed';
export const LEITNER_INTERVALS_DAYS = [1, 2, 4, 8, 16]; // assumption, adjustable
export const BOX_COUNT = 5;
export const EXPORT_FORMAT = 'dotnet-learn-progress';
export const MAX_IMPORT_LENGTH = 1_000_000;
export const MAX_QUESTION_ID_LENGTH = 100;
export const MAX_LESSON_ID_LENGTH = 40;
// Same pattern as the `lesson` field of quiz questions (src/data/quiz/index.js).
export const LESSON_ID_PATTERN = /^[a-z0-9]+-l\d+$/;

// Placement test (see placement.js).
export const PLACEMENT_QUESTION_COUNT = 8;
export const PLACEMENT_MAX_WRONG = 1; // a decision, not an empirical value
export const PLACEMENT_VIA = 'placement';
export const MODULE_KEY_PATTERN = /^[a-z0-9]+$/;
export const MAX_MODULE_KEY_LENGTH = 20;

// Maximum number of questions in one review session; the rest stays due for the next run.
export const REVIEW_SESSION_MAX_QUESTIONS = 20; // a decision, not an empirical value

// Review reminder on lesson pages (see reviewReminder in leitner.js).
export const REMINDER_AFTER_DAYS = 2; // a decision, not an empirical value
export const REMINDER_MIN_DUE = 1; // a decision, not an empirical value

// Display stages for the Leitner boxes (index = box - 1).
// The limits are a decision, not an empirical value – like the intervals above.
export const STAGE_BY_BOX = ['shaky', 'building', 'building', 'solid', 'solid'];
