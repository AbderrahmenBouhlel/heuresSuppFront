import { ResettableStore } from "./ResettableStore";







export abstract class BaseResettableStore<TInput= void>  implements ResettableStore<TInput>{

    private _initialized = false;

    // subclasses must implement these
    protected abstract doInit(input: TInput): void;
    protected abstract doClear(): void;


    public initStore(input: TInput): void {
        if (this._initialized) {
            console.warn(`Store is already initialized. Ignoring initStore call.`);
            return;
        }
        this.doInit(input);
        this._initialized = true;
    }
    public clearStore(): void {
        if (!this._initialized) {
            console.warn(`Store is not initialized. Ignoring clearStore call.`);
            return;
        }
        this.doClear();
        this._initialized = false;
    }

    public isInitialized(): boolean {
        return this._initialized;
    }
}