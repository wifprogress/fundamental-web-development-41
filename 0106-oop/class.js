// CLASS : template untuk membuat object
console.log(`CLASS---------------------------`);
{
  class User {
    adress = ""; // key bisa di deklarasikan atau dengan cara constructor. tidak wawjib di deklarasi
    //typo tapi muncul key "address" dengan menggunakan keyword "this"
    //   fungsi keyword "this", untuk membedakan bila ada nama var dengan value di dalam objek

    constructor(username, email) {
      this.username = username;
      this.email = email;
    }

    addAddress(newAddress) {
      this.address = newAddress;
    }

    greeting() {
      console.log("Hello User!");
    }
  }

  const user1 = new User("John Cena", "johncena@mail.com");
  const user2 = new User("Ayy", "ayy@ayymail.com");
  console.log(user1);
  console.log(user2);
  user1.addAddress("Bogor");
  console.log(user1);
}

// ENCAPSULATION
class bankAccount {
  fullName = "";
  #balance = 0; // # menandakan properties ini sebagai private

  constructor(fullName, initBalance) {
    this.fullName = fullName;
    this.#balance = initBalance;
    Object.freeze(this);
  }

  set updateBalance(newBalance) {
    if (newBalance <= 0) return;

    this.#balance += newBalance;
  }

  get readBalance() {
    return this.#balance;
  }
}

let user01 = new bankAccount("J. Cena", 100);
user01.balance = 50;
user01.updateBalance = 50;
console.log(user01);
console.log(user01.readBalance)
