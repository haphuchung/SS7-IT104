class Account {
    constructor(id, userName, password, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }
    login(password) {
        if (password === this.password) {
            this.isLogin = true;
            console.log(`${this.userName} đăng nhập thành công`);
        }
        else {
            console.log("Sai mật khẩu");
        }
    }
    logout() {
        if (this.isLogin) {
            this.isLogin = false;
            console.log(`${this.userName} đã đăng xuất`);
        }
    }
}
class userAcc extends Account {
    constructor(id, userName, password, role, status) {
        super(id, userName, password, role);
        this.status = status;
    }
    login(password) {
        if (this.status === "banned") {
            console.log(`Tài khoản ${this.userName} đã bị khóa`);
            return;
        }
        super.login(password);
    }
}
class adminAcc extends Account {
    banUser(userId, users) {
        const user = users.find(u => u.id === userId);
        if (user) {
            user.status = "banned";
            console.log(`Người dùng ${user.userName} đã bị cấm`);
        }
        else {
            console.log("Không tìm thấy người dùng cần cấm");
        }
    }
}
// Chạy thử
const users = [
    new userAcc("U001", "Alice", "123456", "user", "active"),
    new userAcc("U002", "Bob", "abcdef", "user", "active")
];
const admin1 = new adminAcc("A001", "Admin", "adminpass", "admin");
console.log("--- Trước khi ban ---");
users[0].login("123456");
users[0].logout();
console.log("\n--- Admin ban Alice ---");
admin1.banUser("U001", users);
console.log("\n--- Thử đăng nhập lại ---");
users[0].login("123456");
