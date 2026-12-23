import { Client, Account, Avatars, TablesDB, Storage } from "appwrite";

const client = new Client()
  .setEndpoint(process.env.APPWRITE_API_ENDPOINT) // Your API Endpoint
  .setProject(process.env.APPWRITE_PROJECT_ID); // Your project ID

const account = new Account(client);
const tablesDB = new TablesDB(client);
const avatars = new Avatars(client);
const storage = new Storage(client);

export { client, account, tablesDB, avatars, storage };
