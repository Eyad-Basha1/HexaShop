export default function PageHeading({
  title,
  subtitle,
  className,
}: {
  title: string;
  subtitle: string;
  className?: string;
}) {
  return (
    <div className={`page-heading ${className || ""}`}>
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="inner-content">
              <h2>{title}</h2>
              <span>{subtitle}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
