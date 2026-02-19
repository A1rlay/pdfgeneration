import Docxtemplater from "docxtemplater";
import PizZip from "pizzip";

import fs from "fs";
import path from "path";

console.log(path.resolve("input.docx"));

const content = fs.readFileSync(path.resolve("input.docx"), "binary");

const zip = new PizZip(content);

const doc = new Docxtemplater(zip, {
  paragraphLoop: true,
  linebreaks: true,
});

doc.render({
  first_name: "John",
  last_name: "Doe",
  phone: "+33666666",
  description: "The Acme Product",
});

const buf = doc.toBuffer();

fs.writeFileSync(path.resolve("output.docx"), buf);
