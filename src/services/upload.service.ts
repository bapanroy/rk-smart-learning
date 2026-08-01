// src/services/upload.service.ts
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { config } from "../config/env";

class UploadService {
    private s3Client: S3Client;

    constructor() {
        this.s3Client = new S3Client({
            region: "auto", // Required for Cloudflare R2
            endpoint: `https://${config.r2.accountId}.r2.cloudflarestorage.com`,
            credentials: {
                accessKeyId: config.r2.accessKeyId,
                secretAccessKey: config.r2.secretAccessKey,
            },
        });
    }

    public async generatePresignedUrl(fileName: string, fileType: string, courseId: string) {
        const objectKey = `raw-videos/${courseId}/${Date.now()}-${fileName}`;

        const command = new PutObjectCommand({
            Bucket: config.r2.bucketName,
            Key: objectKey,
            ContentType: fileType, 
        });

        // URL expires in 15 minutes (900 seconds)
        const signedUrl = await getSignedUrl(this.s3Client, command, { expiresIn: 900 });

        return { uploadUrl: signedUrl, fileKey: objectKey };
    }
}

export const uploadService = new UploadService();