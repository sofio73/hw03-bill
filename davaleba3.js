// bill.js - რესტორნის ანგარიშის განაწილება მეგობრებს შორის

const billText = "87";
const friends = 4;
const wallet = 25;

// ტექსტური ანგარიშის რიცხვად გარდაქმნა
const bill = Number(billText);

// ნაშთის და თითოეული მეგობრის მთელი წილის გამოთვლა
const leftover = bill % friends;
const eachShare = (bill - leftover) / friends;

console.log(`ანგარიში: ${bill} ლარი`);
console.log(`მეგობრების რაოდენობა: ${friends}`);
console.log(`თითოეული იხდის (მთელი რიცხვით): ${eachShare} ლარი`);
console.log(`ნაშთი (გაუნაწილებელი თანხა): ${leftover} ლარი`);

// შემოწმება: მეგობრების რაოდენობა ლუწია თუ კენტი (მხოლოდ === გამოყენებით)
const isFriendsEven = friends % 2 === 0;
console.log(`მეგობრების რაოდენობა ლუწია? ${isFriendsEven}`);

// ორი პირობის შეერთება && ოპერატორით:
// საკმარისია თუ არა საფულეში არსებული თანხა წილის დასაფარად და მეტია თუ არა ანგარიში 0-ზე
const canPayAndValidBill = wallet >= eachShare && bill > 0;
console.log(`თანხა საკმარისია და ანგარიში 0-ზე მეტია? ${canPayAndValidBill}`);

// Number("ten") შემოწმება
console.log(Number("ten"));
// ბეჭდავს NaN (Not-a-Number), რადგან სიტყვა "ten" არ შეიცავს ციფრებს და მისი რიცხვად გარდაქმნა შეუძლებელია.ცდ