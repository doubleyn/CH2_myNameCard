// 1. 가격 PRICE = 4500과 수량 qty = 0을 선언하세요. 수량은 바뀌므로 let을 씁니다.
const PRICE = 4500;
let qty = 0;

/**
 * 수량 버튼 (click 이벤트)
 */
// 2. 화면의 수량(#qty)과 합계(#total)를 바꾸는 render() 함수를 만드세요. 합계는 toLocaleString("ko-KR")로 쉼표를 넣어 9,000원처럼 표시합니다.
const render = () => {
  document.querySelector("#qty").textContent = qty;
  document.querySelector("#total").textContent =
    (PRICE * qty).toLocaleString("ko-KR") + "원";
};

const log = (event) => console.log(`${event.target.id} ${qty}`);

// 3. + 버튼을 누르면 수량을 1 늘리고 render()를 호출한 뒤, 콘솔에 event.target.id와 수량을 출력하세요.
document.querySelector("#plus").addEventListener("click", (e) => {
  qty++;
  render();
  log(e);
});

// 4. - 버튼도 같은 방식으로 만드세요. 단, 수량이 0이면 아무것도 하지 않고 return합니다. 이때는 콘솔에도 출력하지 않습니다.
document.querySelector("#minus").addEventListener("click", (e) => {
  if (qty === 0) return;
  qty--;
  render();
  log(e);
});

/**
 * 요청사항 글자 수 (input 이벤트)
 */
// 5. 요청사항을 입력할 때마다 #req-len에 현재 글자 수/30을 표시하세요.
document.querySelector("#request").addEventListener("input", (e) => {
  const currentLength = event.target.value.length;
  document.querySelector("#req-len").textContent = `${currentLength}/30`;
});

// 6. 글자 수가 25 이상이면 #req-len에 warn 클래스를 붙이고, 25 미만이면 떼세요.
// 힌트: classList.toggle("warn", 조건)은 조건이 true면 클래스를 붙이고 false면 뗍니다.
const WARN_THRESHOLD = 25;

document.querySelector("#request").addEventListener("input", (e) => {
  const currentLength = event.target.value.length;
  document
    .querySelector("#req-len")
    .classList.toggle("warn", currentLength >= WARN_THRESHOLD);
});
