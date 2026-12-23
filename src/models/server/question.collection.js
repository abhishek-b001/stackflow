import { Permission } from "node-appwrite";

import { db, questionCollection } from "../name";
import { tablesDB } from "./config";

export default async function createQuestionCollection() {
  // create collection
  //   const result = await tablesDB.createTable({
  //     databaseId: '<DATABASE_ID>',
  //     tableId: '<TABLE_ID>',
  //     name: '<NAME>',
  //     permissions: [sdk.Permission.read(sdk.Role.any())], // optional
  //     rowSecurity: false, // optional
  //     enabled: false, // optional
  //     columns: [], // optional
  //     indexes: [], // optional
  //     description: '<DESCRIPTION>', // optional
  // });

  await tablesDB.createTable({
    databaseId: db,
    tableId: questionCollection,
    name: questionCollection,
    permissions: [
      Permission.read("any"),
      Permission.read("users"),
      Permission.create("users"),
      Permission.update("users"),
      Permission.delete("users"),
    ],
  });
  console.log("Question collection is created");

  //   const result = await tablesDB.createTextColumn({
  //     databaseId: '<DATABASE_ID>',
  //     tableId: '<TABLE_ID>',
  //     key: '<KEY>',
  //     required: false,
  //     xdefault: 'Hello World', // optional
  //     array: false, // optional
  //     encrypt: false, // optional
  //     description: '<DESCRIPTION>', // optional
  // });

  await Promise.all([
    tablesDB.createTextColumn({
      databaseId: db,
      tableId: questionCollection,
      key: "title",
      size: 100,
      required: true,
    }),
    tablesDB.createTextColumn({
      databaseId: db,
      tableId: questionCollection,
      key: "content",
      size: 10000,
      required: true,
    }),
    tablesDB.createTextColumn({
      databaseId: db,
      tableId: questionCollection,
      key: "authorId",
      size: 50,
      required: true,
    }),
    // The "array: true" property allows the "tags" attribute to store an array of strings.
    tablesDB.createTextColumn({
      databaseId: db,
      tableId: questionCollection,
      key: "tags",
      size: 50,
      required: true,
      array: true,
    }),
    tablesDB.createTextColumn({
      databaseId: db,
      tableId: questionCollection,
      key: "attachmentId",
      size: 50,
      required: false,
    }),
  ]);
  console.log("Question Attributes created");
}
