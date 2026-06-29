import { MessageCircle } from "lucide-react";
import { restaurant } from "../data";

export default function WhatsappButton() {
  return <a className="whatsapp-float" href={restaurant.whatsappUrl} target="_blank" rel="noreferrer" aria-label="Pedir por WhatsApp"><MessageCircle /></a>;
}
