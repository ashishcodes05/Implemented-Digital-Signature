import crypto from "crypto";
import fs from "fs/promises";

export const checkValidAgreement = async (mySecretKey) => {
  const fileContent = await fs.readFile("loan-agreement-signed.md", "utf8");
  const [content, extractedSignature] = fileContent.split("हस्ताक्षर:- ");
  console.log("Extracted Signature", extractedSignature);
  const originalSignature = crypto
    .createHash("sha256")
    .update(content + "हस्ताक्षर:- ")
    .update(mySecretKey)
    .digest("base64url");
  console.log("Original Signature", originalSignature);
  if (originalSignature === extractedSignature) {
    console.log("Agreement is valid");
  } else console.log("Agreement is not valid");
};
