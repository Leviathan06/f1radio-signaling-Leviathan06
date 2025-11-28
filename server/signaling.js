import { Server, OPEN } from "ws";

const wss = new Server({ port: 8080 });
console.log("Signaling 서버 실행 중 ws://localhost:8080");

wss.on("connection", ws => {
  ws.on("message", msg => {
    // 받은 메시지를 전체에게 브로드캐스트 (자기 자신 제외)
    wss.clients.forEach(client => {
      if (client !== ws && client.readyState === OPEN) {
        client.send(msg.toString());
      }
    });
  });
});