const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

const uri = "mongodb://127.0.0.1:27017/stock-market-portfolio";

mongoose
  .connect(uri)
  .then(async () => {
    console.log("MongoDB connected");

    const collections = await mongoose.connection.db
      .listCollections()
      .toArray();

    console.log("Collections:");
    collections.forEach(c => console.log(c.name));
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });

const stockSchema = new mongoose.Schema({
  company: String,
  description: String,
  initial_price: Number,
  price_2002: Number,
  price_2007: Number,
  symbol: String,
});

const Stock = mongoose.model("Stock", stockSchema, "stocks");

mongoose.connection.once("open", async () => {
  try {
    const rawData = await mongoose.connection.db
      .collection("stocks")
      .find({})
      .toArray();

    console.log("Raw MongoDB documents:", rawData.length);

    const mongooseData = await Stock.find();

    console.log("Mongoose documents:", mongooseData.length);
  } catch (err) {
    console.error(err);
  }
});

const watchlistSchema = new mongoose.Schema({
  stockId: { type: mongoose.Schema.Types.ObjectId, ref: "Stock" },
  addedAt: { type: Date, default: Date.now },
});

const Watchlist = mongoose.model("Watchlist", watchlistSchema);

app.get("/api/stocks", async (req, res) => {
  try {
    const stocks = await Stock.find();

    console.log("Stocks found:", stocks.length);
    console.log(stocks);

    res.json(stocks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.get("/api/watchlist", async (req, res) => {
  try {
    const list = await Watchlist.find().populate("stockId");
    res.json(list);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.post("/api/watchlist", async (req, res) => {
  try {
    const { stockId } = req.body;
    const exists = await Watchlist.findOne({ stockId });
    if (exists) return res.json({ message: "Already in watchlist" });
    const item = new Watchlist({ stockId });
    await item.save();
    res.json({ message: "Added to watchlist" });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.delete("/api/watchlist/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Watchlist.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "Watchlist item not found" });
    }
    res.json({ message: "Removed from watchlist" });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});