import { v_UserAction } from "./UI/v_UserAction";
import { v_Login } from "./UI/v_Login";
import { l_User } from "./logic/l_User";

class App {
    private vUserAction: v_UserAction;
    private vLogin: v_Login;
    private lUser: l_User;

    constructor() {
        this.lUser = new l_User();
        this.vUserAction = new v_UserAction();
        this.vLogin = new v_Login();

        this.init();
    }

    private init(): void {
        // Initial state update
        this.vUserAction.update(this.lUser.getState());

        // Event listeners
        window.addEventListener("login-click", () => {
            this.vLogin.show();
        });

        window.addEventListener("logout-click", () => {
            this.lUser.logout();
            this.vUserAction.update(this.lUser.getState());
        });

        window.addEventListener("login-submit", (e: any) => {
            const { username, password } = e.detail;
            // Simple mock login logic
            if (username && password) {
                this.lUser.login(username);
                this.vUserAction.update(this.lUser.getState());
                this.vLogin.hide();
            } else {
                alert("Please enter both username and password");
            }
        });
    }
}

// Start the app
new App();
