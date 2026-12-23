import OpenButton from "./openButton";

export default function CTA({ title, children, type = "contact", course, action }) {
  return (
    <section className="cta">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>{children}</p>
        </div>
        <OpenButton type={type} course={course} className="btn sun">
          {action}
        </OpenButton>
      </div>
    </section>
  );
}
