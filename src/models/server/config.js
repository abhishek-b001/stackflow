import { Client, Avatars, TablesDB, Storage, Users } from "node-appwrite";

const client = new Client()
  .setEndpoint(process.env.APPWRITE_API_ENDPOINT) //Appwrite end point
  .setProject(process.env.APPWRITE_PROJECT_ID) //Appwrite project id
  .setKey(process.env.APPWRITE_API_KEY); //Appwrite api key

const tablesDB = new TablesDB(client);
const avatars = new Avatars(client);
const storage = new Storage(client);
const users = new Users(client);

export { client, tablesDB, avatars, storage, users };
