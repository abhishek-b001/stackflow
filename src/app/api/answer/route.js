import { answerCollection, db } from "@/models/name";
import { tablesDB, users } from "@/models/server/config";
import { NextResponse } from "next/server";
import { ID } from "node-appwrite";

export async function POST(request) {
  try {
    const { questionId, answer, authorId } = await request.json();

    const response = await tablesDB.createRow({
      databaseId: db,
      tableId: answerCollection,
      rowId: ID.unique(),
      data: {
        content: answer,
        authorId: authorId,
        questionId: questionId,
      },
    });

    // Increase answer writer author reputation
    const userData = await users.getPrefs({
      userId: authorId,
    });

    await users.updatePrefs({
      userId: authorId,
      prefs: {
        reputation: Number(userData.reputation) + 1,
      },
    });

    return NextResponse.json(
      { data: response },
      {
        status: 201,
      },
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      {
        message: error.message || "Something went wrong",
      },
      {
        status: error.code || 500,
      },
    );
  }
}

export async function DELETE(request) {
  try {
    const { answerId } = await request.json();
    const answerRow = await tablesDB.getRow({
      databaseId: db,
      tableId: answerCollection,
      rowId: answerId,
    });

    const response = await tablesDB.deleteRow({
      databaseId: db,
      tableId: answerCollection,
      rowId: answerId,
    });

    // decrease the reputation of answer writer
    const userData = await users.getPrefs({
      userId: answerRow.authorId,
    });

    await users.updatePrefs({
      userId: answerRow.authorId,
      prefs: {
        reputation: Number(userData.reputation) - 1,
      },
    });

    return NextResponse.json({ data: response }, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      {
        message: error.message || "Something went wrong",
      },
      {
        status: error.code || 500,
      },
    );
  }
}
