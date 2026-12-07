// ① 비동기 실행 순서 확인하기
// console.log("주문 접수");

// setTimeout(() => {
//   console.log("커피 완성");
// }, 1000);

// console.log("다음 손님 받기");

// ② async / await 사용하기
// 커피를 만드는 비동기 함수
function makeCoffee(menu, ms) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (menu === "") {
        // 주문 실패
        reject(new Error("메뉴를 선택해 주세요"));
      } else {
        // 주문 성공
        resolve(`${menu} 완성`);
      }
    }, ms);
  });
}

async function main() {
  console.log("커피 주문 시작");

  try {
    const res1 = await makeCoffee("아메리카노", 1000);
    console.log(res1);

    const res2 = await makeCoffee("카페라떼", 1500);
    console.log(res2);

    const res3 = await makeCoffee("", 500);
    console.log(res3);
  } catch (e) {
    console.log(`주문 실패: ${e.message}`);
  }
}

main();

// 도전 과제
const url = "https://jsonplaceholder.typicode.com/todos/1";

const response = await fetch(url);
const data = await response.json();
const { userId, id, title, completed } = data;

console.log(title);
console.log(completed);
