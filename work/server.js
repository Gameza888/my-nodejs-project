const express = require("express");
const app = express();
const PORT = 3000;

// เปิด public เป็นโฟลเดอร์เว็บ
app.use(express.static("public"));

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
