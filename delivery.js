//   პროგრამა ითვლის შეკვეთის მიტანის საფასურს.
//   თუ მომხმარებელი წევრია ან შეკვეთის ჯამი 50 ლარი
//   ან მეტია, მიტანა უფასოა.
//   სხვა შემთხვევაში საფასურია 3 ლარი + 0.5 ლარი
//   ყოველ კილომეტრზე.


// data
const orderTotal = 20;   // შეკვეთის ჯამი (ლარი)
const distanceKm = 12;   // მანძილი (კმ)
const isMember = false;  // წევრია თუ არა

// calculation
const standardFee = 3 + 0.5 * distanceKm;

// decision
let deliveryFee;
let message;

if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
  message = "მიტანა უფასოა";
} else {
  deliveryFee = standardFee;
  message = `მიტანის საფასურია ${deliveryFee} ლარი`;
}

// result
console.log(`შეკვეთა: ${orderTotal} ლარი, მანძილი: ${distanceKm} კმ, ${message}, სულ გადასახდელია ${orderTotal + deliveryFee} ლარი.`);
