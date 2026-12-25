import { Permission } from "node-appwrite";
import { questionAttachmentBucket } from "../name";
import { storage } from "./config";

// const result = await storage.getBucket({
//     bucketId: '<BUCKET_ID>',
// });

// const result = await storage.createBucket({
//     bucketId: '<BUCKET_ID>',
//     name: '<NAME>',
//     permissions: [sdk.Permission.read(sdk.Role.any())], // optional
//     fileSecurity: false, // optional
//     enabled: false, // optional
//     maximumFileSize: 1, // optional
//     allowedFileExtensions: [], // optional
//     compression: sdk.Compression.None, // optional
//     encryption: false, // optional
//     antivirus: false, // optional
//     transformations: false, // optional
//     description: '<DESCRIPTION>', // optional
//     stripMetadata: false, // optional
// });

export default async function getOrCreateStorage() {
  try {
    await storage.getBucket({ bucketId: questionAttachmentBucket });
    console.log("Storage Connected");
  } catch (error) {
    try {
      await storage.createBucket({
        bucketId: questionAttachmentBucket,
        name: questionAttachmentBucket,
        permissions: [
          Permission.create("users"),
          Permission.read("any"),
          Permission.read("users"),
          Permission.update("users"),
          Permission.delete("users"),
        ],
        fileSecurity: false,
        allowedFileExtensions: ["jpg", "png", "gif", "jpeg", "webp", "heic"],
      });

      console.log("Storage Created");
      console.log("Storage Connected");
    } catch (error) {
      console.error("Error creating storage:", error);
    }
  }
}
