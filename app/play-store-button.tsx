import { Play } from "lucide-react";
import styles from "./play-store-button.module.css";

export default function PlayStoreButton() {
  return (
    <a
      className={styles.button}
      href="https://play.google.com/store/apps/details?id=in.homevoi.app"
      aria-label="Get Homevoi on Google Play"
    >
      <Play size={18} fill="currentColor" aria-hidden="true" />
      <span>Get it on Google Play</span>
    </a>
  );
}
