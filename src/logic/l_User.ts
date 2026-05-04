import { IUserAction } from "../interfaces/IUserAction";

export class l_User {
    private state: IUserAction;

    constructor() {
        this.state = {
            isLoggedIn: false,
            username: null
        };
    }

    public login(username: string): void {
        this.state.isLoggedIn = true;
        this.state.username = username;
        // In a real app, we would store the token here
        localStorage.setItem("user", JSON.stringify(this.state));
    }

    public logout(): void {
        this.state.isLoggedIn = false;
        this.state.username = null;
        localStorage.removeItem("user");
    }

    public getState(): IUserAction {
        const saved = localStorage.getItem("user");
        if (saved) {
            this.state = JSON.parse(saved);
        }
        return this.state;
    }
}
