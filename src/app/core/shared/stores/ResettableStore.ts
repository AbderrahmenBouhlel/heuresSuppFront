


export interface ResettableStore<TInput = any> {
  /** Initialize store with input (like teacherData) */
  initStore(input: TInput): void;

  /** Clear all internal state */
  clearStore(): void;

  /** Optional: name of the store for debugging or registration */
  storeName?: string;
  isInitialized(): boolean;  // 👈 new method
}