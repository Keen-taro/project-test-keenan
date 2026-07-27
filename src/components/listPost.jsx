import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const BASE_URL = "/api/ideas";

export default function ListPost() {

    const [searchParams, setSearchParams] = useSearchParams();

    const page = Number(searchParams.get("page")) || 1;
    const perPage = Number(searchParams.get("perPage")) || 10;
    const sort = searchParams.get("sort") || "-published_at";

    const [posts, setPosts] = useState([]);
    const [meta, setMeta] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        async function fetchIdeas() {

            setLoading(true);

            try {

                const response = await fetch(
                    `${BASE_URL}?page[number]=${page}&page[size]=${perPage}&append[]=small_image&append[]=medium_image&sort=${sort}`,
                    {
                        headers: {
                            Accept: "application/json",
                        },
                    }
                );

                const result = await response.json();
                console.log(result.data[0]);
                setPosts(result.data);
                setMeta(result.meta);

            } catch (err) {
                console.error(err);
            }

            setLoading(false);

        }

        fetchIdeas();

    }, [page, perPage, sort]);

    return (

        <section className="max-w-7xl mx-auto p-48">

            {/* Filter */}
            <div className="flex justify-between items-center mb-8">

                <div>
                    Showing {(page - 1) * perPage + 1} -
                    {" "}
                    {Math.min(page * perPage, meta.total || 0)}
                    {" "}
                    of {meta.total || 0}
                </div>

                <div className="flex gap-4">

                    <select
                        className="border rounded px-3 py-2"
                        value={perPage}
                        onChange={(e) =>
                            setSearchParams({
                                page: 1,
                                perPage: e.target.value,
                                sort
                            })
                        }
                    >
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                        <option value={50}>50</option>
                    </select>

                    <select
                        className="border rounded px-3 py-2"
                        value={sort}
                        onChange={(e) =>
                            setSearchParams({
                                page: 1,
                                perPage,
                                sort: e.target.value
                            })
                        }
                    >
                        <option value="-published_at">
                            Newest
                        </option>

                        <option value="published_at">
                            Oldest
                        </option>

                    </select>

                </div>

            </div>

            {/* Loading */}

            {loading && (

                <div className="text-center py-10">
                    Loading...
                </div>

            )}

            {/* Card */}

            {!loading && (

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

                    {posts.map((post) => (

                        <div
                            key={post.id}
                            className="rounded-lg overflow-hidden shadow hover:shadow-lg transition"
                        >

                            <div className="aspect-[16/9]">

                                <img
                                    src={
                                        post.small_image?.[0]?.url ??
                                        post.medium_image?.[0]?.url
                                    }
                                    alt={post.title}
                                    loading="lazy"
                                    className="w-full h-full object-cover"
                                />

                            </div>

                            <div className="p-4">

                                <p className="text-sm text-gray-500 mb-2">

                                    {new Date(post.published_at)
                                        .toLocaleDateString("id-ID", {
                                            day: "2-digit",
                                            month: "long",
                                            year: "numeric"
                                        })}

                                </p>

                                <h2 className="font-semibold text-lg line-clamp-3">

                                    {post.title}

                                </h2>

                            </div>

                        </div>

                    ))}

                </div>

            )}

            {/* Pagination */}

            <div className="flex justify-center gap-4 mt-10">

                <button

                    disabled={page <= 1}

                    className="border rounded px-4 py-2 disabled:opacity-50"

                    onClick={() =>
                        setSearchParams({
                            page: page - 1,
                            perPage,
                            sort
                        })
                    }

                >
                    Previous
                </button>

                <span className="flex items-center">

                    Page {page} of {meta.last_page || 1}

                </span>

                <button

                    disabled={page >= (meta.last_page || 1)}

                    className="border rounded px-4 py-2 disabled:opacity-50"

                    onClick={() =>
                        setSearchParams({
                            page: page + 1,
                            perPage,
                            sort
                        })
                    }

                >
                    Next
                </button>

            </div>

        </section>

    );

}