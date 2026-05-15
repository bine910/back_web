const express = require("express");
const cors = require("cors");
const dbConnect = require("./db/dbConnect");
const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");
const commentRoutes = require("./routes/commentRoutes");
const newsRoutes = require("./routes/newsRoutes");
const app = express();

dbConnect();
app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/news", newsRoutes);

app.listen(8080, () => {
  console.log("server listening on port 8080");
});