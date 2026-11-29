const APP_URL = "https://univiaschool.vercel.app";

export default function DynamicExplorerButton() {
  return (
    <a
      className="button button--primary button--explore"
      href={APP_URL}
      target="_blank"
      rel="noopener noreferrer"
    >
      Explorer UNIVIA
      <span aria-hidden="true">↗</span>
    </a>
  );
}
