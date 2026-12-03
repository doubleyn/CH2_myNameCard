// 5번. 요금 규칙을 함수로 나누기
console.log(`호이스팅 확인: ${getBaseFee(17)}원`);

function getBaseFee(age) {
  if (Number.isNaN(age)) return null;
  if (age <= 19) return 40000;
  if (age <= 64) return 60000;
  return 30000;
}

const getWeekendFee = function (day) {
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

  let discountedFee = Math.round(fee * 0.9);
  if (hasCoupon) discountedFee -= 5000;
  return discountedFee;
};

function calcFee(ageText, day, isMember, hasCoupon) {
  const age = Number(ageText);
  const baseFee = getBaseFee(age);

  if (baseFee === null) return null;

  const weekendFee = getWeekendFee(day);
  return applyDiscount(baseFee + weekendFee, isMember, hasCoupon);
}

console.log(`이수영: ${calcFee("17", "토", true, true)}원`);
console.log(`김칸트: ${calcFee("30", "화", true)}원`);
console.log(`정우주: ${calcFee("abc", "월", false, false) ?? "나이를 확인해 주세요"}`);

// 6번. 객체 배열과 콜백으로 명단 처리하기
const members = [
  { name: "이수영", ageText: "17", day: "토", isMember: true, hasCoupon: true },
  { name: "김칸트", ageText: "30", day: "화", isMember: true, hasCoupon: false },
  { name: "박건강", ageText: "70", day: "일", isMember: false, hasCoupon: true },
  { name: "최하늘", ageText: "45", day: "수", isMember: false, hasCoupon: false },
];

members.push({ name: "정우주", ageText: "abc", day: "월", isMember: false, hasCoupon: false });
members.unshift({ name: "한바다", ageText: "8", day: "일", isMember: true, hasCoupon: false });

console.log("=== 수강생 명단 ===");
console.log(
  `수강생 ${members.length}명 / 첫 번째: ${members[0].name} / 마지막: ${members.at(-1).name}`,
);

const forEachMember = (list, action) => {
  for (const member of list) {
    action(member);
  }
};

const names = [];
const fees = [];

forEachMember(members, (member) => {
  names.push(member.name);

  const fee = calcFee(member.ageText, member.day, member.isMember, member.hasCoupon);

  if (fee === null) {
    console.log(`${member.name}: 나이를 확인해 주세요`);
    return;
  }

  fees.push(fee);
  console.log(`${member.name}: ${fee}원`);
});

let sum = 0;
for (const fee of fees) {
  sum += fee;
}
const average = Math.round(sum / fees.length);

console.log(
  `계산 완료 ${fees.length}명 · 합계 ${sum.toLocaleString("ko-KR")}원 · 평균 ${average.toLocaleString("ko-KR")}원`,
);
console.log(
  `박건강 등록 여부: ${names.includes("박건강")} / 최하늘 위치: ${names.indexOf("최하늘")} / 강하늘 위치: ${names.indexOf("강하늘")}`,
);
console.log(`기존 수강생: ${names.slice(1, 5).join(",")}`);

// 7번. 센터 정보를 객체로 관리하고 JSON으로 저장하기
const center = {
  name: "KANT 체육센터",
  phone: "02-123-4567",
  courses: ["수영기초", "아쿠아로빅"],
  memo: "임시 메모",
};

center.phone = "02-765-4321";
delete center.memo;
center.openTime = "06:00";
center.courses.push("필라테스");
center.monthlyTotal = sum;

const centerJson = JSON.stringify(center);
const restoredCenter = JSON.parse(centerJson);

console.log("=== 센터 정보 JSON ===");
console.log(centerJson);
console.log(typeof centerJson, typeof restoredCenter);
console.log(
  `${restoredCenter.name} · 강좌 ${restoredCenter.courses.length}개 (최근 추가: ${restoredCenter.courses.at(-1)}) · 이번 달 수강료 ${restoredCenter.monthlyTotal.toLocaleString("ko-KR")}원`,
);
