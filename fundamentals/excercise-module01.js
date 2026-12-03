// 1. Write a code to find area of rectamgle
// 2. perimeter of a rectangle
// 3. find diameter, circumference, and area of a circle
// 4. find angle of a triangle if 2 angles are given
// 5. convert days to years, months, and days
// 6. difference between dates (dd/mm/yyyy) in days

// 1. area of rectangle
// width * length

let lengthOfRectangle = 5;
let widthOfRectangle = 4;
let areaOfRectangle = lengthOfRectangle * widthOfRectangle;

console.log(
  `1. Rectangle Area. Length = ${lengthOfRectangle}. Width = ${widthOfRectangle}.`,
);
console.log(`   Area = ${areaOfRectangle}.`);

// 2. perimeter of a rectangle
let perimeterOfRectangle = 2 * (lengthOfRectangle + widthOfRectangle);

console.log(
  `2. Rectangle Perimeter. Length = ${lengthOfRectangle}. Width = ${widthOfRectangle}.`,
);
console.log(`   Perimeter = ${perimeterOfRectangle}.`);

// 3. diameter, circumference, area of a cirlce

let radiusOfCircle = 5;
let diameterOfCircle = 2 * radiusOfCircle;
let circumferenceOfCircle = 2 * radiusOfCircle * Math.PI;
let areaOfCircle = Math.PI * radiusOfCircle ** 2;

console.log(
  `3. Circle Radius = ${radiusOfCircle}. Diameter = ${diameterOfCircle}.`,
);
console.log(
  `   Circumference = ${circumferenceOfCircle.toFixed(2)}. Area = ${areaOfCircle.toFixed(2)}.`,
);

// 4. angle of triangle if 2 are known
let angle1 = 30;
let angle2 = 65;
let angleRemain = 180 - angle1 - angle2;

console.log(
  `4. Triangle. Angle 1 = ${angle1}. Angle 2 = ${angle2}. Angle 3 = ${angleRemain}.`,
);

// 5. days to year, months, and days
// input totalDay
// find year. totalDay / 365 days.
// find the days left.
// find month. days left / 30.
// find day. days left / 30 but find the remainder

let totalDay = 365;
let year = Math.trunc(totalDay / 365);
let remainingDayAfterYear = totalDay % 365;

let month = Math.trunc(remainingDayAfterYear / 30);
let day = remainingDayAfterYear % 30;

console.log(
  `5. If days = ${totalDay}. ${year} year, ${month} month, ${day} days.`,
);

//  6. differences of 2 dates (dd/mm/yyyy) in days
// input year, month, day. 2 sets
// find differences in year, month, day. individually
// convert remainder to days
// sum the results

let year1 = 2;
let month1 = 10;
let day1 = 5;

let year2 = 1;
let month2 = 10;
let day2 = 7;

let yearDiff = Math.abs(year1 - year2) * 365;
let monthDiff = Math.abs(month1 - month2) * 30;
let dayDiff = Math.abs(day1 - day2);
let daySum = yearDiff + monthDiff + dayDiff;

console.log(`6. Date 1 = ${year1} year, ${month1} month, ${day1} days.`);
console.log(`   Date 2 = ${year2} year, ${month2} month, ${day2} days.`);
console.log(`   Difference = ${daySum} days.`);
