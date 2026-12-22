// The OA mark: an A that passes under the O on the left and over it on the right.
// The browser tab's icon in public/favicon.svg is a heavier drawing of the same mark.
export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 64 64" width="40" height="40" aria-hidden="true">
      <path
        className="logo-o"
        d="M52.56 48.45A26.8 26.8 0 1 0 44.5 54.91L41.11 49.95A20.8 20.8 0 1 1 49.6 42.3Z"
      />
      <path
        className="logo-a"
        d="M47.74 44C51.36 51.7 54 56.8 60 58L56.15 58C46.7 58 45.02 52.68 40.95 44L34.82 30.97Q32 24.97 29.18 30.97L21.86 46.55L17.16 42.08L25.89 23.5Q32 10.5 38.11 23.5ZM11.83 52.32C9.78 55.33 7.45 57.31 4 58L7.85 58C11.57 58 14.09 57.17 16.02 55.64Z"
      />
    </svg>
  );
}
