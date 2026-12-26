import { db, questionCollection } from "@/models/name";
import { tablesDB } from "@/models/server/config";
import EditQues from "./EditQues";

const Page = async ({ params }) => {
  const question = await tablesDB.getRow({
    databaseId: db,
    tableId: questionCollection,
    rowId: params.quesId,
  });

  return <EditQues question={question} />;
};

export default Page;
