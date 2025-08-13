class Account {
    constructor(accountNumber, initialBalance) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
        this.history = [];
        this.status = "active";
    }
    deposit(amount) {
        if (amount > 0) {
            this.balance += amount;
            this.history.push(`Nạp: +${amount} | Số dư: ${this.balance}`);
        }
    }
    withdraw(amount) {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            this.history.push(`Rút: -${amount} | Số dư: ${this.balance}`);
        }
    }
    showHistory() {
        console.log(`Lịch sử giao dịch của ${this.accountNumber}:`);
        this.history.forEach(item => console.log(item));
    }
}
class CheckingAccount extends Account {
    constructor(accountNumber, initialBalance, overdraftLimit) {
        super(accountNumber, initialBalance);
        this.overdraftLimit = overdraftLimit;
    }
    withdraw(amount) {
        if (amount > 0 && this.balance - amount >= -this.overdraftLimit) {
            this.balance -= amount;
            this.history.push(`Rút: -${amount} | Số dư: ${this.balance}`);
        }
        else {
            console.log("Không thể rút quá hạn mức thấu chi.");
        }
    }
}
const acc = new CheckingAccount("987654", 1000, 500);
acc.deposit(200);
acc.withdraw(1100);
acc.withdraw(700);
acc.showHistory();
