export function startPriceFeed(cb: (id: string, price: number) => void) {
  setInterval(() => {
    cb("eth", 1700 + Math.random() * 200);
    cb("btc", 60000 + Math.random() * 2000);
  }, 800);
}
