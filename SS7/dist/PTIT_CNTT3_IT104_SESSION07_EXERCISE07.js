// Lớp Account
class Account {
    constructor(accountNumber, initialBalance) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
        this.history = [];
        this.status = "active";
    }
    // Nạp tiền
    deposit(amount) {
        if (amount > 0) {
            this.balance += amount;
            this.history.push(`Nạp: +${amount} | Số dư: ${this.balance}`);
        }
    }
    // Rút tiền
    withdraw(amount) {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            this.history.push(`Rút: -${amount} | Số dư: ${this.balance}`);
        }
    }
    // Xem lịch sử
    showHistory() {
        console.log(`Lịch sử giao dịch của ${this.accountNumber}:`);
        this.history.forEach(item => console.log(item));
    }
}
// Lớp SavingAccount
class SavingAccount extends Account {
    constructor(accountNumber, initialBalance, interestRate) {
        super(accountNumber, initialBalance);
        this.interestRate = interestRate;
    }
    // Rút tiền (không vượt quá số dư)
    withdraw(amount) {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            this.history.push(`Rút: -${amount} | Số dư: ${this.balance}`);
        }
        else {
            console.log("Không thể rút quá số dư hiện có.");
        }
    }
}
// Kiểm thử
const savingAcc = new SavingAccount("123456", 1000, 0.05);
savingAcc.deposit(500);
savingAcc.withdraw(300);
savingAcc.withdraw(1200);
savingAcc.showHistory();
