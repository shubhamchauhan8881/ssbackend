import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import OpenAI from "openai";
import PRODUCTS from "./assets/data.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors({ origin: "*", allowedHeaders: "*" }));
app.use(bodyParser.json());

const client = new OpenAI({
	apiKey: process.env.ENV_VARIABLE,
});

app.get("/products", async (req, res) => {
	res.status(200).json(PRODUCTS);
});

app.post("/recommend", async (req, res) => {
	const { query } = req.body;

	try {
		const prompt = `
	    You are a product recommendation engine.
	    User searched for: "${query}".
	    Available products: ${JSON.stringify(PRODUCTS)}.
	    Recommend the best matching products from the list in JSON format.
	  `;

		const completion = await client.chat.completions.create({
			model: "gpt-4o-mini",
			messages: [{ role: "user", content: prompt }],
		});

		const text = completion.choices[0].message.content;

		let recommendations = [];
		try {
			recommendations = JSON.parse(text);
		} catch {
			recommendations = [];
		}

		res.status(200).json({ recommendations });
	} catch (error) {
		console.error("Error:", error);
		res.status(500).json({ error: "Failed to fetch recommendations" });
	}
});

app.listen(PORT, () =>
	console.log(`Server running on http://localhost:${PORT}`)
);
