// src/config/env.ts
import dotenv from 'dotenv';

dotenv.config();

export const config = {
    port: process.env.PORT || 4001,
    r2: {
        accountId: process.env.CLOUDFLARE_ACCOUNT_ID as string,
        accessKeyId: process.env.R2_ACCESS_KEY_ID as string,
        secretAccessKey: process.env.R2_SECRET_ACCESS_KEY as string,
        bucketName: process.env.R2_BUCKET_NAME as string,
    }
};