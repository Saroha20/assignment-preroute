/**
 * Utility: make specific keys of T optional.
 * Usage: Optional<User, 'id' | 'createdAt'>
 */
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/**
 * Utility: make a type where at least one key is required.
 */
export type AtLeastOne<T> = { [K in keyof T]: Pick<T, K> }[keyof T];

/**
 * Generic select option shape (used in dropdowns/selects).
 */
export interface SelectOption<T = string> {
  label: string;
  value: T;
}

/**
 * Shared status type used across Test and Question entities.
 */
export type PublishStatus = "draft" | "live";