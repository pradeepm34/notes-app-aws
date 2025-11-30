const { DynamoDBClient, ScanCommand } = require("@aws-sdk/client-dynamodb");
// const client = new DynamoDBClient({});
const client = new DynamoDBClient({
  region: "us-east-1",
  endpoint: process.env.DYNAMODB_ENDPOINT,
  credentials: {
    accessKeyId: "test",
    secretAccessKey: "test",
  },
});

exports.handler = async () => {
  const result = await client.send(
    new ScanCommand({
      TableName: process.env.TABLE_NAME,
    })
  );

  const notes = result.Items.map((i) => ({
    noteId: i.noteId.S,
    content: i.content.S,
  }));

  return {
    statusCode: 200,
    body: JSON.stringify(notes),
  };
};
