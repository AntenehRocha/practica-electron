import { MongoClient } from "mongodb";
const client = new MongoClient(
  "mongodb+srv://antenehro_db_user:antenehrocha@cluster0.rfzgpbk.mongodb.net/proyecto-electron",
);
export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}
// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await client.close();
}
