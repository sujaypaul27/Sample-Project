export function Logo({ variant = 'light', size = 'md' }) {
  const frameClass = variant === 'dark' ? 'logo-frame logo-frame--dark' : 'logo-frame logo-frame--light';
  const imgClass = size === 'lg' ? 'logo-img logo-img--lg' : 'logo-img';

  return (
    <span className={frameClass}>
      <img
        src="/images/rmd-logo.png"
        alt="R.M.D. Engineering College Crest"
        className={imgClass}
        width={size === 'lg' ? 56 : 44}
        height={size === 'lg' ? 56 : 44}
      />
    </span>
  );
}
