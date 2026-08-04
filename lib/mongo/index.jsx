import { MongoClient } from "mongodb";

let clientPromise;

/**
 * Devuelve la conexión a MongoDB creándola de forma perezosa, para que el
 * proyecto compile y arranque aunque `DATABASE_URL` no esté definida: solo
 * falla la ruta que realmente necesita la base de datos.
 *
 * En desarrollo la promesa se guarda en `globalThis` para que el hot reload de
 * Next no abra una conexión nueva en cada recarga.
 */
export default function getClientPromise() {
	const uri = process.env.DATABASE_URL;

	if (!uri) throw new Error("Falta la variable de entorno DATABASE_URL con la URI de MongoDB.");

	if (process.env.NODE_ENV !== "production") {
		if (!globalThis._mongoClientPromise) globalThis._mongoClientPromise = new MongoClient(uri).connect();
		return globalThis._mongoClientPromise;
	}

	if (!clientPromise) clientPromise = new MongoClient(uri).connect();

	return clientPromise;
}
