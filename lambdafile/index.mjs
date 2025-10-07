// index.js
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

const AWS = require("aws-sdk");

const firehose = new AWS.Firehose({ region: process.env.AWS_REGION });

exports.handler = async (event) => {
  const body = JSON.parse(event.body);
  const record = {
    Data: JSON.stringify(body) + "\n" // Firehose expects newline-delimited records
  };

  const params = {
    DeliveryStreamName: process.env.FIREHOSE_NAME,
    Record: record
  };

  await firehose.putRecord(params).promise();

  return {
    statusCode: 200,
    body: JSON.stringify({ status: "ok" })
  };
};
