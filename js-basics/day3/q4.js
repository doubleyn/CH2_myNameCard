/**
 * ① `try / catch / finally`
 *
 * 1. 문자열을 받아 `JSON.parse()`로 객체로 변환하는 `parseOrder(text)` 함수를 만드세요.
 *     - 성공하면 변환된 객체를 반환합니다.
 *     - 실패하면 `catch`에서 `"주문 읽기 실패:"`와 `error.name`을 출력하고 `null`을 반환합니다.
 *     - 성공하든 실패하든 `finally`에서 `"주문 데이터 확인 끝"`을 출력합니다.
 *
 * 2. 다음 두 문자열을 `parseOrder()` 함수에 전달하고 결과를 각각 `order1`, `order2`에 저장하세요.
 */

const parseOrder = (text) => {
  try {
    return JSON.parse(text);
  } catch (error) {
    console.log("주문 읽기 실패:", error.name);
    return null;
  } finally {
    console.log("주문 데이터 확인 끝");
  }
};

const text1 = '{"menu":"카페라떼","qty":2,"customer":{"name":"김칸트"}}';
const text2 = "{menu: 카페라떼}";

const order1 = parseOrder(text1);
const order2 = parseOrder(text2);

console.log(order1); // { menu: '카페라떼', qty: 2, customer: { name: '김칸트' } }
console.log(order2); // null

/**
 * ② 옵셔널 체이닝(?.)과 널 병합(??)
 *
 * 3. ?.와 ??를 사용해 다음 값을 콘솔에 한 줄씩 출력하세요.
 */
console.log(order1?.customer?.name ?? "비회원");
console.log(order1?.customer?.phone ?? "연락처 없음");
console.log(order2?.menu ?? "주문 없음");

/**
 * ③ throw new Error
 *
 * 4. 다음 조건을 만족하는 `usePoint(point, price)` 함수를 만드세요.
 *    - 결제 금액이 보유 포인트보다 크면 `throw new Error("포인트가 부족합니다.")`를 실행합니다.
 *    - 그렇지 않으면 남은 포인트를 반환합니다.
 *
 * 5. try / catch를 사용하여 다음 두 함수를 차례대로 호출하세요. 성공하면 "남은 포인트: ...P" 형식으로 출력하고, 실패하면 catch에서 "결제 실패:"와 error.message를 출력하세요.
 */
const usePoint = (point, price) => {
  if (price > point) throw new Error("포인트가 부족합니다.");
  return point - price;
};

try {
  const point = usePoint(10000, 4500);
  console.log(`남은 포인트: ${point}P`); // 남은 포인트: 5500P
} catch (e) {
  console.log(`결제 실패: ${e.message}`);
}

try {
  const point = usePoint(5500, 9000);
  console.log(`남은 포인트: ${point}P`);
} catch (e) {
  console.log(`결제 실패: ${e.message}`); // 결제 실패: 포인트가 부족합니다.
}
