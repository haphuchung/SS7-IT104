// Lớp Account
class Account {
    public accountNumber: string;
    protected balance: number;
    protected history: string[];
    protected status: string;

    constructor(accountNumber: string, initialBalance: number) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
        this.history = [];
        this.status = "active";
    }

    // Nạp tiền
    public deposit(amount: number): void {
        if (amount > 0) {
            this.balance += amount;
            this.history.push(`Nạp: +${amount} | Số dư: ${this.balance}`);
        }
    }

    // Rút tiền
    public withdraw(amount: number): void {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            this.history.push(`Rút: -${amount} | Số dư: ${this.balance}`);
        }
    }

    // Xem lịch sử
    public showHistory(): void {
        console.log(`Lịch sử giao dịch của ${this.accountNumber}:`);
        this.history.forEach(item => console.log(item));
    }
}

// Lớp SavingAccount
class SavingAccount extends Account {
    public interestRate: number;

    constructor(accountNumber: string, initialBalance: number, interestRate: number) {
        super(accountNumber, initialBalance);
        this.interestRate = interestRate;
    }

    // Rút tiền (không vượt quá số dư)
    public override withdraw(amount: number): void {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            this.history.push(`Rút: -${amount} | Số dư: ${this.balance}`);
        } else {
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
