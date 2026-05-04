import { View } from "./View";
import { IUserAction } from "../interfaces/IUserAction";

export class v_UserAction extends View {
    private loginBtn: HTMLButtonElement | null = null;
    private logoutBtn: HTMLButtonElement | null = null;
    private usernameSpan: HTMLSpanElement | null = null;

    constructor() {
        super("user-action-container");
    }

    protected init(): void {
        this.loginBtn = this.element.querySelector("#login-btn");
        this.logoutBtn = this.element.querySelector("#logout-btn");
        this.usernameSpan = this.element.querySelector("#username");

        this.loginBtn?.addEventListener("click", () => {
            const event = new CustomEvent("login-click");
            window.dispatchEvent(event);
        });

        this.logoutBtn?.addEventListener("click", () => {
            const event = new CustomEvent("logout-click");
            window.dispatchEvent(event);
        });
    }

    public update(data: IUserAction): void {
        if (data.isLoggedIn) {
            this.loginBtn?.classList.add("hidden");
            this.logoutBtn?.classList.remove("hidden");
            if (this.usernameSpan) {
                this.usernameSpan.textContent = data.username || "";
            }
        } else {
            this.loginBtn?.classList.remove("hidden");
            this.logoutBtn?.classList.add("hidden");
            if (this.usernameSpan) {
                this.usernameSpan.textContent = "";
            }
        }
    }
}
