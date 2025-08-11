class AccountHolder{
    constructor(firstName,lastName,accountNumber){
        this.firstName = firstName;
        this.lastName = lastName;
        this.accountNumber = accountNumber; 
        this.balance = 0;
    }
    getfullName(){
        return `${this.firstName} ${this.lastName}`;
    }
    static roi=4;
    credit(amount){
this.balance+=amount;
    }
    debit(amount){
        this.balance-=amount;
    }
    getAccountBalance(){
        return this.balance;
}}
console.log("Rate of Interest : ",AccountHolder.roi);
let kundan=new AccountHolder("Kundan","Singh",20289120);
console.log("Welcome ",kundan.getfullName());
console.log("Balance :",kundan.getAccountBalance());
kundan.credit(1000);
kundan.debit(100);
console.log("Updated Balance :",kundan.getAccountBalance());
