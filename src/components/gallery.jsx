import Image from "next/image";
import { gallery } from "@/data/people";

export default function Gallery({ limit }) {
  return (
    <ul className="gallery">
      {gallery.slice(0, limit).map(({ src, caption }) => (
        <li key={src}>
          <figure>
            <div>
              <Image src={src} alt="" fill sizes="(max-width: 700px) 80vw, 400px" />
            </div>
            <figcaption>{caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
