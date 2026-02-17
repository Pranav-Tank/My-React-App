type HeaderProps = {
  title: string;
  description: string;
};

function Header(props: HeaderProps) {
  return (
    <section className="  py-5">
      <div className="container text-center">
        <h1 className="fw-bold mb-2">{props.title}</h1>
        <p className="lead ">
          {props.description}
        </p>
      </div>
    </section>
  );
}

export default Header;
