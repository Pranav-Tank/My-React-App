import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { getTopHeadlines } from "../api/news";
import NewsCard from "./NewsCard";
import Header from "./Header";
import NewsCardLoader from "./NewsCardLoader.tsx";

function NewsList() {
    const [category, setCategory] = useState("technology");
    const [page, setPage] = useState(1);

    const {
        data: articles = [],
        isLoading,
        isFetching,
        isError,
    } = useQuery({
        queryKey: ["news", category, page],
        queryFn: () => getTopHeadlines(category, page),
    });

    const categories = [
        "technology",
        "business",
        "sports",
        "health",
        "entertainment",
    ];

    // if (isFetching && <p>Updating...</p>) return <p>Loading news...</p>;
    if (isError) {
        return (
            <div className="alert alert-danger text-center mt-4">
                Failed to load news. Please try again later.
            </div>
        );
    }

    return (
        <div>
            <Header title={"My News App"} description="Stay updated with the latest headlines from around the world" />
            <div className="container">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h4 className="fw-semibold">Top Headlines</h4>

                    <select
                        className="form-select w-auto shadow"
                        value={category}
                        onChange={(e) => {
                            setCategory(e.target.value);
                            setPage(1);
                        }}
                    >
                        {categories.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat.toUpperCase()}
                            </option>
                        ))}
                    </select>
                </div>

            </div>

            <div className="container mt-4 mb-2">
                <div className="row g-4">
                    {(isLoading || isFetching) &&
                        Array.from({ length: 5 }).map((_, index) => (
                            <div className="col-md-4" key={index}>
                                <NewsCardLoader />
                            </div>
                        ))}

                    {!isLoading &&
                        articles.map((article, index) => (
                            <div className="col-md-4" key={index}>
                                <NewsCard article={article} />
                            </div>
                        ))}
                </div>


                <div className="d-flex justify-content-between align-items-center mt-4 ">
                    <button
                        className="btn btn-outline-secondary"
                        disabled={page === 1 || isFetching}
                        onClick={() => setPage((p) => Math.max(p - 1, 1))}
                    >
                        ← Previous
                    </button>

                    <span className="text-muted">
                        Page {page}
                    </span>

                    <button
                        className="btn btn-outline-secondary"
                        disabled={articles.length < 5 || isFetching}
                        onClick={() => setPage((p) => p + 1)}
                    >
                        Next →
                    </button>
                </div>
            </div>
        </div>
    );

}

export default NewsList;