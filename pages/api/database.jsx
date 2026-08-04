import getClientPromise from "@/lib/mongo";

export default async function handler(req, res) {
	try {
		const client = await getClientPromise();
		const db = client.db("projetoreciclagem");

		const posts = await db.collection("depositos").find({}).limit(1).toArray();

		res.status(200).json(posts);
	} catch (error) {
		console.error(error);
		res.status(500).json({ error: "No se pudo consultar la base de datos." });
	}
}
