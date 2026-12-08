require("dotenv").config();
const {PutObjectCommand,DeleteObjectCommand}=require("@aws-sdk/client-s3")
const s3=require("./config/s3");
const testConnection=async()=>{
    const key="Connection-test.txt";
    try{
        await s3.send(
            new PutObjectCommand({
                Bucket:process.env.AWS_S3_BUCKET_NAME,
                Key:key,
                Body:"AWS S3 Connection Successfull"
            })
        );
        console.log("S3 Connection Successful");
        await s3.send(
            new DeleteObjectCommand({
                Bucket:process.env.AWS_S3_BUCKET_NAME,
                Key:key
            })
        );
        console.log("Test file deleted Successfully");
    }catch(error){
        console.error("S3 Connection failed:",error);
    }
};
testConnection();