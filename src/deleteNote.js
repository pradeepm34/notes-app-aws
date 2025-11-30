const {
  DynamoDBClient,
  DeleteItemCommand,
} = require("@aws-sdk/client-dynamodb");
// const client = new DynamoDBClient({});
const client = new DynamoDBClient({
  region: "us-east-1",
  endpoint: process.env.DYNAMODB_ENDPOINT,
  credentials: {
    accessKeyId: "test",
    secretAccessKey: "test",
  },
});

exports.handler = async (event) => {
  const noteId = event.pathParameters.noteId;

  await client.send(
    new DeleteItemCommand({
      TableName: process.env.TABLE_NAME,
      Key: { noteId: { S: noteId } },
    })
  );

  return {
    statusCode: 200,
    body: JSON.stringify({ message: "Note deleted", noteId }),
  };
};
