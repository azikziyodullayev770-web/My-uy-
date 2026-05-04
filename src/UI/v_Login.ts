import { View } from "./View";

export class v_Login extends View {
    private form: HTMLFormElement | null = null;
    private usernameInput: HTMLInputElement | null = null;
    private passwordInput: HTMLInputElement | null = null;
    private closeBtn: HTMLButtonElement | null = null;

    constructor() {
        super("login-modal");
    }

    protected init(): void {
        this.form = this.element.querySelector("#login-form");
        this.usernameInput = this.element.querySelector("#login-username");
        this.passwordInput = this.element.querySelector("#login-password");
        this.closeBtn = this.element.querySelector("#close-login");

        this.form?.addEventListener("submit", (e) => {
            e.preventDefault();
            const username = this.usernameInput?.value;
            const password = this.passwordInput?.value;
            
            const event = new CustomEvent("login-submit", {
                detail: { username, password }
            });
            window.dispatchEvent(event);
        });

        this.closeBtn?.addEventListener("click", () => {
            this.hide();
        });
    }

    public update(data: any): void {
        // No specific update logic needed for login view yet
    }

    public show(): void {
        this.element.classList.remove("hidden");
    }

    public hide(): void {
        this.element.classList.add("hidden");
        if (this.form) this.form.reset();
    }
}
