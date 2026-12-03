/** 오늘 수행 범위: 5~7번 문제(2일차 미션) **
- ** 5번:** 요금 규칙을 함수로 나누기
- ** 6번:** 객체 배열과 콜백으로 수강생 명단 처리하기
- ** 7번:** 센터 정보를 객체로 관리하고 JSON으로 저장하기
기존 `js-basics/mission.js`는 그대로 두고, 새 파일 ** `js-basics/mission2.js` ** 에 작성합니다.
문제마다 `node mission2.js`로 실행해 예상 출력과 비교하세요. */

// 5번 문제 시작 
// console.log(applyDiscount(45000, true, true))
console.log(`호이스팅 확인: ${getBaseFee(17).toLocaleString("ko-KR")}원`);

function getBaseFee(age) {
    if (Number.isNaN(age)) return null;
    if (age <= 19) return 40000;
    else if (age <= 64) return 60000;
    else return 30000;
};

const getWeekendFee = function getWeekendFee(day) {
    switch (day) {
        case "토":
        case "일":
            return 5000;
        default:
            return 0;
    }
};

const applyDiscount = (fee, isMember, hasCoupon = false) => {
    if (!isMember) return fee;
    fee = Math.round(fee * 0.9);
    if (hasCoupon) return fee -= 5000;
    else return fee;
};

function calcFee(ageText, day, isMember, hasCoupon) {
    const age2 = Number(ageText)
    const baseFee = getBaseFee(age2);
    if (baseFee === null) return null;
    const weekendFee = getWeekendFee(day);
    const totalFee = baseFee + weekendFee;
    const finalFee = applyDiscount(totalFee, isMember, hasCoupon); return finalFee;

};

console.log(`이수영: ${calcFee(17, "토", true, true).toLocaleString("ko-KR")}원`);
console.log(`김칸트: ${calcFee(30, "화", true, false).toLocaleString("ko-KR")}원`);
console.log(`정우주: ${calcFee("abc", "월", false, false) ?? "나이를 확인해 주세요"}`);

// 6번 문제
console.log(`=== 수강생 명단 === `)

const members = [
    { name: "이수영", ageText: "17", day: "토", isMember: true, hasCoupon: true },
    { name: "김칸트", ageText: "30", day: "화", isMember: true, hasCoupon: false },
    { name: "박건강", ageText: "70", day: "일", isMember: false, hasCoupon: true },
    { name: "최하늘", ageText: "45", day: "수", isMember: false, hasCoupon: false },
];

members.push({ name: "정우주", ageText: "abc", day: "월", isMember: false, hasCoupon: false });
members.unshift({ name: "한바다", ageText: "8", day: "일", isMember: true, hasCoupon: false });

console.log(`수강생 ${members.length}명 / 첫 번째: ${members[0].name} / 마지막: ${members.at(-1).name}`)

function forEachMember(list, action) {
    for (const member of list) {
        action(member);
    }
};


const names = [];
const fees = [];
forEachMember(members, (m) => {
    names.push(m.name);
    const memberFee = calcFee(m.ageText, m.day, m.isMember, m.hasCoupon)
    if (memberFee === null) {
        console.log(m.name, "나이를 확인해 주세요");
        return;
    }
    fees.push(memberFee);
    console.log(m.name, memberFee);
});

let sum = 0;

for (const f of fees) {
    sum += f;
};

console.log(`계산 완료: ${fees.length}명 · 합계: ${sum.toLocaleString("ko-KR")}원 · 평균: ${Math.round(sum / fees.length).toLocaleString("ko-KR")}원`)

console.log(names.includes("박건강"));
console.log(names.indexOf("최하늘"));
console.log(names.indexOf("강하늘"));

const copyArray = names.slice(1, 5);
console.log(`기존 수강생: ${copyArray}`);

// 7번 문제

const center = {
    name: "KANT 체육센터",
    phone: "02-123-4567",
    courses: ["수영기초", "아쿠아로빅"],
    memo: "임시 메모",
};
console.log(center);

center.phone = "02-765-4321";   // 수정
delete center.memo;             // 삭제
center.openTime = "06:00";       // 추가

center.courses.push("필라테스");

center.monthlyTotal = sum;

const jsonStr = JSON.stringify(center);
console.log(jsonStr);

const saved = JSON.parse(jsonStr);
console.log(typeof jsonStr, typeof saved);
console.log(`${saved.name}· 강좌 ${saved.courses.length}개 (최근 추가: 필라테스) · 이번 달 수강료 ${saved.monthlyTotal.toLocaleString("ko-KR")}원`)

//center를 const로 선언했는데도 속성을 바꿀 수 있는 이유를 생각해 보세요.
// 마지막 질문의 답을 저의 생각으론
// 나라는 사람은 그대로지만 나의 속성은 바뀔 수 있다는 거 