const { DynamoDBClient, PutItemCommand } = require("@aws-sdk/client-dynamodb");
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
  const body = JSON.parse(event.body);
  const noteId = Date.now().toString();

  await client.send(
    new PutItemCommand({
      TableName: process.env.TABLE_NAME,
      Item: {
        noteId: { S: noteId },
        content: { S: body.content },
      },
    })
  );

  return {
    statusCode: 200,
    body: JSON.stringify({ message: "Note created", noteId }),
  };
};
