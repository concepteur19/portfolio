// Project registry. To add a project:
// 1. create src/content/projects/<id>/index.ts (and its images) following the existing fiches;
// 2. import it below and add one line { file: "<id>/index.ts", data: <import> }.
// No display component needs to change.
import clickSchool from "./click-school";
import connecteur360 from "./connecteur360";
import foodAnimation from "./food-animation";
import fretlink from "./fretlink";
import hakuStudio from "./haku-studio";
import kibreeze from "./kibreeze";
import koli from "./koli";
import maxit from "./maxit";
import nikeProduct from "./nike-product";
import restCountries from "./rest-countries";
import subscribe from "./subscribe";
import weddingPassport from "./wedding-passport";
import whatsappQr from "./whatsapp-qr";

export const projectEntries: { file: string; data: unknown }[] = [
  { file: "kibreeze/index.ts", data: kibreeze },
  { file: "connecteur360/index.ts", data: connecteur360 },
  { file: "maxit/index.ts", data: maxit },
  { file: "subscribe/index.ts", data: subscribe },
  { file: "wedding-passport/index.ts", data: weddingPassport },
  { file: "whatsapp-qr/index.ts", data: whatsappQr },
  { file: "fretlink/index.ts", data: fretlink },
  { file: "koli/index.ts", data: koli },
  { file: "haku-studio/index.ts", data: hakuStudio },
  { file: "click-school/index.ts", data: clickSchool },
  { file: "rest-countries/index.ts", data: restCountries },
  { file: "food-animation/index.ts", data: foodAnimation },
  { file: "nike-product/index.ts", data: nikeProduct },
];
