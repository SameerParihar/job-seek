const { MongoClient } = require("mongodb");

const uri = process.env.MONGODB_URI;

const client = new MongoClient(uri, {
    autoSelectFamily: false,
});

async function test() {
    try {
        console.log("Connecting to MongoDB...");

        await client.connect();

        console.log("Connected!");

        await client.db().command({ ping: 1 });

        console.log("Ping successful!");
    } catch (error) {
        console.error("MongoDB connection failed:");
        console.error(error);
    } finally {
        await client.close();
    }
}

test();