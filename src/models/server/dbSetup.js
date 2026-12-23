import { db } from "../name";
import createAnswerCollection from "./answer.collection";
import createCommentCollection from "./comment.collection";
import createQuestionCollection from "./question.collection";
import createVoteCollection from "./vote.collection";

import { tablesDB } from "./config";

// const result = await tablesDB.get({
//     databaseId: '<DATABASE_ID>',
// });

// const result = await tablesDB.create({
//     databaseId: '<DATABASE_ID>',
//     name: '<NAME>',
//     enabled: false, // optional
//     description: '<DESCRIPTION>', // optional
//     specification: 'serverless', // optional
//     replicas: 0, // optional
//     syncMode: 'async', // optional
// });

export default async function getOrCreateDB() {
  try {
    await tablesDB.get({ databaseId: db });
    console.log("Database connection");
  } catch (error) {
    try {
      await tablesDB.create({ databaseId: db, name: db });
      console.log("database created");
      //create collections
      await Promise.all([
        createQuestionCollection(),
        createAnswerCollection(),
        createCommentCollection(),
        createVoteCollection(),
      ]);
      console.log("Collection created");
      console.log("Database connected");
    } catch (error) {
      console.log("Error creating databases or collection", error);
    }
  }

  return tablesDB;
}
