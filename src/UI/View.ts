export abstract class View {
    protected element: HTMLElement;

    constructor(id: string) {
        const el = document.getElementById(id);
        if (!el) {
            throw new Error(`Element with id ${id} not found`);
        }
        this.element = el;
        this.init();
    }

    protected abstract init(): void;
    public abstract update(data: any): void;

    public show(): void {
        this.element.classList.remove("hidden");
    }

    public hide(): void {
        this.element.classList.add("hidden");
    }
}
