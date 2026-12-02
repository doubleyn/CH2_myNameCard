// 1단계. 회원 정보 출력
const name = "이수영";
const ageText = "17";
const course = "수영기초";
const day = "토";
const isMember = true;
const hasCoupon = true;

console.log(`회원: ${name} / 나이: ${ageText}세 / 강좌: ${course} (${day}요일)`);

// 2단계. 나이 구분과 기본 요금
const age = Number(ageText);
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

console.log(`구분: ${ageGroup} / 기본 요금: ${baseFee}원`);

// 3단계. 주말반과 할인
let classType;
let extraFee;

switch (day) {
  case "토":
  case "일":
    classType = "주말반";
    extraFee = 5000;
    break;
  default:
    classType = "평일반";
    extraFee = 0;
}

let fee = baseFee + extraFee;

if (isMember) {
  fee = Math.round(fee * 0.9);
  if (hasCoupon) {
    fee -= 5000;
  }
}

const membershipLabel = isMember ? "회원" : "비회원";

console.log(`${course} ${classType} · ${membershipLabel} → 월 수강료 ${fee}원`);

// 4단계. 누적 수강료
let total = 0;

for (let month = 1; month <= 6; month++) {
  total += fee;
  console.log(`${month}개월: ${total}원`);
}

total = 0;
let months = 0;

while (total < 300000) {
  total += fee;
  months++;
}

console.log(`${months}개월째에 누적 ${total}원으로 30만 원 이상이 됩니다.`);

// 5단계. 수강생 명단을 배열로
const members = [
  [name, "17", "토", true, true],
  ["김칸트", "30", "화", true, false],
  ["박건강", "70", "일", false, true],
  ["최하늘", "45", "수", false, false],
  ["정우주", "abc", "월", false, false],
];
const fees = [];
let weekendCount = 0;

console.log("=== 수강생별 월 수강료 ===");
for (const member of members) {
  const memberName = member[0];
  const memberAge = Number(member[1]);
  const memberDay = member[2];
  const memberIsMember = member[3];
  const memberHasCoupon = member[4];

  // 도전 과제: 잘못된 나이는 건너뛰기
  if (Number.isNaN(memberAge)) {
    console.log(`${memberName}: 나이를 확인해 주세요`);
    continue;
  }

  let memberFee;

  if (memberAge <= 19) {
    memberFee = 40000;
  } else if (memberAge <= 64) {
    memberFee = 60000;
  } else {
    memberFee = 30000;
  }

  switch (memberDay) {
    case "토":
    case "일":
      memberFee += 5000;
      weekendCount++;
      break;
    default:
      memberFee += 0;
  }

  if (memberIsMember) {
    memberFee = Math.round(memberFee * 0.9);

    if (memberHasCoupon) memberFee -= 5000;
  }

  console.log(`${memberName}: ${memberFee}원`);

  fees.push(memberFee);
}

let sum = 0;

for (const memberFee of fees) {
  sum += memberFee;
}

const average = Math.round(sum / fees.length);

console.log(`수강생 ${fees.length}명 · 합계 ${sum}원 · 평균 ${average}원`);
console.log(`주말반 수강생: ${weekendCount}명`);
console.log(`합계(쉼표 표시): ${sum.toLocaleString("ko-KR")}원`);
