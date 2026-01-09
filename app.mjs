import crypto from "node:crypto"
import fs from "node:fs/promises"
import { checkValidAgreement } from "./check.mjs";

const fileHandle1 = await fs.open("loan-agreement.md");
const readStream = fileHandle1.createReadStream();
const hash = crypto.createHash("sha256");
const mySecretKey = "my-secret-key";

// const fileHandle2 = await fs.open('loan-agreement-signed.md', 'w');
// const writeStream = fileHandle2.createWriteStream();

readStream.on('data', (chunk) => {
    hash.update(chunk);
    // writeStream.write(chunk);
})

readStream.on("end", async() => {
    hash.update(mySecretKey);
    const signature = hash.digest("base64url");
    // writeStream.end(signature)
    // console.log("Original Signature", signature)
    await checkValidAgreement(mySecretKey);
})

