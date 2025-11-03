import './style.css'

interface Tile {
  value: string,
  el: HTMLDivElement | null
}

type RequiredNutNull<T> = {
  [P in keyof T]: NonNullable<T[P]>
}

const tileList: Tile[] = [];
const tileTrueArray: string[] = []
let startTimer: number | null = null;

const swaip = (i: number, j: number) => {
  const tmpText = tileList[i].el?.textContent;

  const tmpValue = tileList[i].value;
  if(tileList[i].el && tileList[j].el && tmpText) {

    tileList[i].el.textContent = tileList[j].el.textContent
    tileList[i].el.dataset.value = tileList[j].value;
    tileList[i].value = tileList[j].value

    tileList[j].el.textContent = tmpText
    tileList[j].el.dataset.value = tmpValue;
    tileList[j].value = tmpValue
  }
}

const clickEvent = (event: Event) => {
  const target = event.target as HTMLElement | null;
  const index = target?.getAttribute('data-index');

  if(!target || !index) return;
  const idx = Number(index);
  let moveIdx: null | number = null;

  const moveUp = idx - 4;
  if(moveUp >= 0 && tileList[moveUp].value === '0') { // 上と入れ替え
    moveIdx = moveUp;
  }

  const moveDown = idx + 4
  if(moveDown < 16 && tileList[moveDown].value === '0') { // 下と入れ替え
    moveIdx = moveDown;
  }

  const moveLeft = idx - 1;
  if(idx % 4 !== 0 && tileList[moveLeft].value === '0') { // 左と入れ替え
    moveIdx = moveLeft;
  }

  const moveRight = idx + 1;
  if(idx % 4 !== 3 && tileList[moveRight].value === '0') { // 右と入れ替え
    moveIdx = moveRight;
  }

  if(moveIdx !== null) {
    swaip(idx, moveIdx)
  };
  if(isComplete()) completeView();
}

const isComplete = () => {
  const completeArray = tileList.map(obj => obj.value);
  console.log(completeArray);
  console.log(tileTrueArray);
  return completeArray.every((value, idx) => value === tileTrueArray[idx])
}

const completeView = () => {

  const finishTime = new Date().getTime();
  let text = 'time Error!!!'
  if(startTimer) {
    const totalTime = finishTime - startTimer;
    document.body.classList.add('is-complete');

    const sec = Math.floor(totalTime/1000) % 60;
    const min = Math.floor(totalTime/1000/60) % 60;
    text = `${String(min).padStart(2, '0')}分${String(sec).padStart(2, '0')}秒`
  }

  const timeTextEl = document.querySelector('.js-time-text')
  if(timeTextEl) timeTextEl.textContent = text;

  const btn = document.querySelector('.js-start-btn');
  if(btn) btn.textContent = 'リ・スタート!!'
}

const setValue = (allNum: number) => {
  let num = Math.floor((Math.random() * 100) % allNum)
  if(tileList.filter((obj) => obj.value === `${num}`).length !== 0) num = setValue(allNum);

  return num;
}

const topBtn = () => {
  const btn = document.querySelector('.js-start-btn');

  btn?.addEventListener('click', (event) => {
    event.preventDefault()

    const body = document.body;

    if(body.classList.contains('init')) {
      body.classList.remove('init');
      startTimer = new Date().getTime();
    }

    if(body.classList.contains('is-complete')) {
      window.location.reload();
    }
  })
}

const init = () => {

  const board = document.querySelector('.js-slide-board');
  const boardSize = {
    col: 4,
    row: 4,
    allNum: 4 * 4
  }

  Array(boardSize.allNum).fill(null).map(() => {
    const valueNum = setValue(boardSize.allNum);
    tileList.push({
      value: `${valueNum}`,
      el: null
    })

  })


  for (let i = 0; i < boardSize.col; i++) {
    for (let j = 0; j < boardSize.row; j++) {
      const tileEl = document.createElement('div');
      const index = i * 4 + j;

      tileTrueArray.push(`${index}`)

      tileEl.className = 'tile';
      tileEl.dataset.index = `${index}`;
      tileEl.dataset.value = tileList[index].value;
      tileEl.textContent = tileList[index].value === '0' ? '' : `${tileList[index].value}`.padStart(2, '0');

      tileEl.addEventListener('click', clickEvent);

      board?.appendChild(tileEl);
      tileList[index].el = tileEl
    }
  }

  tileTrueArray.push('0')
  tileTrueArray.splice(0, 1)

  topBtn();
}

window.addEventListener('DOMContentLoaded', () => {
  init();
})