// 1	연령별 기본 요금	19세 이하 청소년 40,000원 / 20~64세 성인 60,000원 / 65세 이상 경로 30,000원
// 2	주말반 추가 요금	토·일요일 5,000원 추가
// 3	회원 할인	기본 요금과 추가 요금의 합계에서 10% 할인 후 반올림
// 4	쿠폰 할인	회원이면서 쿠폰이 있으면 5,000원 추가 할인
// 오늘은 4단계까지

const name = "이수영";
const ageText = "17";
const course = "수영기초";
const day = "토";
const isMember = true;
const hasCoupon = true;

console.log(`회원: ${name} / 나이: ${ageText} / 강좌: ${course} (${day}요일)`);

let age = Number(ageText);
console.log(typeof ageText, typeof age);

let ageGroup;
let baseFee;

if (age <= 19) {
  ageGroup = "청소년";
  baseFee = 40000;
} else if (age <= 64) {
  ageGroup = "성인";
  baseFee = 60000;
} else {
  ageGroup = "경로";
  baseFee = 30000;
}
console.log(`구분: ${ageGroup}/ 기본 요금: ${baseFee}원`);

let dayGroup;
let extraFee;

switch (day) {
  case "토":
  case "일":
    dayGroup = "주말반";
    extraFee = 5000;
    break;
  default:
    dayGroup = "평일반";
    extraFee = 0;
}

let fee = baseFee + extraFee;

if (isMember === true) {
  fee = Math.round(fee * 0.9);
}
if (isMember && hasCoupon) {
  fee -= 5000;
}

const memberLabel = isMember === true ? "회원" : "비회원";
console.log(`${course} ${dayGroup} · ${memberLabel} → 월 수강료: ${fee}원`);

let total = 0;
let months = 0;

for (let i = 1; i < 7; i++) {
  total += fee;
  console.log(`${i}개월: ${total}원`);
}

total = 0;

while (total < 300000) {
  total += fee;
  months++;
}
console.log(`${months}개월째에 누적 ${total}원으로 30만 원 이상이 됩니다.`);

const members = [
  ["이수영", "17", "토", true, true],
  ["김칸트", "30", "화", true, false],
  ["최하늘", "70", "일", false, true],
  ["박건강", "45", "수", false, false],
];

console.table(members);
