
import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const DB_NAME = process.env.DB_NAME || 'product_comparison';

async function checkActivity() {
    const client = new MongoClient(MONGODB_URI);
    await client.connect();
    const db = client.db(DB_NAME);

    const activity = await db.collection('user_activity').find({}).toArray();
    console.log(`Found ${activity.length} user activity records.`);

    if (activity.length > 0) {
        console.log('Sample Activity (Latest):');
        const latest = activity[activity.length - 1]; // naive latest
        console.log(JSON.stringify(latest, null, 2));
    } else {
        console.log('No user activity found. Tracking might be failing or no interaction yet.');
    }

    // Check if we have products
    const productCount = await db.collection('master_products').countDocuments();
    console.log(`Total Master Products: ${productCount}`);

    if (productCount > 0) {
        const sample = await db.collection('master_products').findOne({});
        console.log('Sample Product:', JSON.stringify(sample, null, 2));
    }

    client.close();
}

checkActivity();
