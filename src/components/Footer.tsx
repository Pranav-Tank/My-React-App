function Footer() {
  return (
    <footer className="bg-body mt-3 shadow">
      <div className="container py-3">
        <div className="row align-items-center">
          {/* Left */}
          <div className="col-md-6 text-center text-md-start text-muted">
            © {new Date().getFullYear()} My React App. All rights reserved.
          </div>

          {/* Right */}
          <div className="col-md-6 text-center text-md-end">
            Pranav Tank
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
