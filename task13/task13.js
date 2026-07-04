
function* couponGenerator() {
  yield "WELCOME10";
  yield "SAVE20";
  yield "SUPER30";
  yield "MEGA50";
  return "No More Coupons";
}

function generateCoupons() {
  let output = "";
  const coupons = couponGenerator();

  let nextCoupon = coupons.next();
  while (!nextCoupon.done) {
    output += nextCoupon.value + "<br>";
    nextCoupon = coupons.next();
  }

  output += nextCoupon.value;

  document.getElementById("output").innerHTML = output;
}