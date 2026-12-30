import { personalInfo } from "@/data/resume";
import { shareImage, shareImageSize } from "@/lib/share-image";

export const alt = `${personalInfo.name}, ${personalInfo.title}`;
export const size = shareImageSize;
export const contentType = "image/png";

export default function Image() {
  return shareImage(personalInfo.name, personalInfo.title);
}
