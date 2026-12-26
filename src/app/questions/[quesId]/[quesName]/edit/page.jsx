import { db, questionCollection } from "@/models/name";
import { tablesDB } from "@/models/server/config";
import EditQues from "./EditQues";

const Page = async ({ params }) => {
  params = await params;
  const question = await tablesDB.getRow({
    databaseId: db,
    tableId: questionCollection,
    rowId: params.quesId,
  });

  return <EditQues question={JSON.parse(JSON.stringify(question))} />;
};

export default Page;
