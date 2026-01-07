import vision from "@google-cloud/vision";

const client = new vision.ImageAnnotatorClient({
  keyFilename: "config/vision-key.json", 
});

export const extractTextFromImageOrPDF = async (filePath) => {
  const [result] = await client.documentTextDetection(filePath);
  return result.fullTextAnnotation?.text || "";
};
