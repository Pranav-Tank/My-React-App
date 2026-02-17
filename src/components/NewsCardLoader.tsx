function NewsCardLoader() {
  return (
    <div className="card h-100 shadow">
      <div
        className="placeholder-glow"
        style={{ height: "180px", backgroundColor: "#b6bbbfff" }}
      />

      <div className="card-body">
        <h6 className="card-title placeholder-glow">
          <span className="placeholder col-10"></span>
        </h6>

        <p className="card-text placeholder-glow">
          <span className="placeholder col-12"></span>
          <span className="placeholder col-8"></span>
        </p>

        <span className="btn btn-primary disabled placeholder col-4"></span>
      </div>
    </div>
  );
}

export default NewsCardLoader;
