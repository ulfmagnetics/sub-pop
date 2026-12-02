import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';

// Shared DocumentClient (AWS SDK v3, provided by the Lambda Node.js runtime).
// removeUndefinedValues keeps SDK v2 DocumentClient behaviour, which skipped
// undefined attributes instead of throwing.
export const dynamodb = DynamoDBDocumentClient.from(new DynamoDBClient({}), {
  marshallOptions: { removeUndefinedValues: true },
});
