import clientPromise from "./mongo";

const DB_NAME = "pushSystem";
const COLLECTION = "tokens";
export async function ensureIndexes() {

  const client = await clientPromise;
  const db = client.db("pushSystem");

  await db.collection("tokens").createIndex(
    { token: 1 },
    { unique: true }
  );

  console.log("✅ Token index ensured");
}
export async function upsertToken(token: string) {

  const client = await clientPromise;
  const db = client.db(DB_NAME);

  await db.collection(COLLECTION).updateOne(
    { token },
    {
      $set: {
        token,
        updatedAt: new Date(),
      },
      $setOnInsert: {
        createdAt: new Date(),
      }
    },
    { upsert: true }
  );
}

export async function getAllTokens(): Promise<string[]> {

  const client = await clientPromise;
  const db = client.db(DB_NAME);

  const docs = await db
    .collection(COLLECTION)
    .find({})
    .project({ token: 1, _id: 0 })
    .toArray();

  return docs.map(d => d.token);
}

export async function deleteToken(token: string) {

  const client = await clientPromise;
  const db = client.db(DB_NAME);

  await db.collection(COLLECTION).deleteOne({ token });
}