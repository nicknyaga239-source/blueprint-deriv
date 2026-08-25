const APP_ID = "1089";

let socket = null;

export function connectToDeriv(symbol, onTick, onStatus) {
  socket = new WebSocket(
    `wss://ws.derivws.com/websockets/v3?app_id=${APP_ID}`
  );

  socket.onopen = () => {
    onStatus("CONNECTED");

    socket.send(
      JSON.stringify({
        ticks: symbol,
        subscribe: 1
      })
    );
  };

  socket.onmessage = (event) => {
    const data = JSON.parse(event.data);

    if (data.tick) {
      onTick({
        symbol: data.tick.symbol,
        price: data.tick.quote,
        epoch: data.tick.epoch
      });
    }

    if (data.error) {
      console.error("Deriv error:", data.error);
      onStatus("ERROR");
    }
  };

  socket.onerror = () => {
    onStatus("ERROR");
  };

  socket.onclose = () => {
    onStatus("DISCONNECTED");
  };

  return () => {
    if (socket) {
      socket.close();
      socket = null;
    }
  };
}
