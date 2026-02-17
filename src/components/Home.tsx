import { Link } from "react-router-dom";
import Header from "./Header";

function Home() {
  return (
    <>
      <Header title="My React Learning Project" description="A modern React application built to understand real-world concepts
            like state management, API handling, caching, mutations, and UI
            design using React Query and Bootstrap." />

      {/* App Modules */}
      <section className="bg-body py-5 ">
        <div className="container">
          <div className="row g-4">
            {/* Tasks */}
            <div className="col-md-6">
              <div className="card news-card shadow h-100">
                <div className="card-body">
                  <h3 className="card-title">📝 Task Management</h3>
                  <p className="text-muted">
                    The Tasks module demonstrates how to build a complete CRUD
                    system using React Query with local simulated APIs.
                  </p>

                  <ul className="text-muted">
                    <li>Add, delete & toggle tasks</li>
                    <li>Optimistic UI updates</li>
                    <li>Mutation loading indicators</li>
                    <li>Error handling with retry</li>
                  </ul>

                  <div className="text-center mb-2">
                    <Link to="/tasks" className="btn btn-primary mt-2">
                      Go to Tasks
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* News */}
            <div className="col-md-6">
              <div className="card news-card shadow h-100">
                <div className="card-body">
                  <h3 className="card-title">📰 News Application</h3>
                  <p className="text-muted">
                    The News module focuses on consuming real APIs and managing
                    pagination, categories, and performance.
                  </p>

                  <ul className="text-muted">
                    <li>External API integration</li>
                    <li>Pagination & category filters</li>
                    <li>Skeleton loaders</li>
                    <li>Graceful error states</li>
                  </ul>
                  <div className="text-center mb-2">
                    <Link to="/news" className="btn btn-success mt-2 center">
                      Go to News
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What This App Teaches */}
      <section className="container my-5 ">
        <div className="text-center mb-4">
          <h2 className="fw-semibold">What This Project Covers</h2>
          <p className="text-muted">
            This application is designed to demonstrate practical usage of
            modern frontend technologies.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100 shadow">
              <div className="card-body">
                <h5 className="card-title text-primary">React Fundamentals</h5>
                <ul className="text-muted">
                  <li>Components & Props</li>
                  <li>State & Events</li>
                  <li>Conditional Rendering</li>
                  <li>Reusable UI Components</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow">
              <div className="card-body">
                <h5 className="card-title text-success">
                  React Query (TanStack)
                </h5>
                <ul className="text-muted">
                  <li>API Fetching with useQuery</li>
                  <li>Mutations (Add / Delete / Update)</li>
                  <li>Cache Management</li>
                  <li>Loading & Error States</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow">
              <div className="card-body">
                <h5 className="card-title text-warning">UI & UX</h5>
                <ul className="text-muted">
                  <li>Bootstrap Layout System</li>
                  <li>Responsive Design</li>
                  <li>Skeleton Loaders</li>
                  <li>Professional UI Patterns</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>



       {/* Why React Query */}
      <section className="container my-5 ">
        <div className="text-center">
          <h2 className="fw-semibold">Why React Query?</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: "700px" }}>
            React Query removes the complexity of managing server state in React
            applications. Instead of manually handling loading, errors, caching,
            and synchronization, React Query provides a structured and scalable
            approach.
          </p>

          <div className="row mt-4 g-4 ">
            <div className="col-md-3">
              <div className="p-3 border rounded bg-body shadow">
                🚀 Automatic Caching
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-3 border rounded bg-body shadow">
                🔄 Background Refetching
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-3 border rounded bg-body shadow">
                ⚡ Optimistic Updates
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-3 border rounded bg-body shadow">
                🧠 Better State Separation
              </div>
            </div>
          </div>
        </div>
      </section> 
    </>
  );
}

export default Home;
