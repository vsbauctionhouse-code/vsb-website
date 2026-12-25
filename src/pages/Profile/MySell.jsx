import { useEffect, useState } from "react";
import { X } from "lucide-react";
import axiosInstance from "../../api/axiosInstance";
import MessageCard from "../../components/MessageCard";

const PAGE_SIZE = 10;

const formatDate = (value) =>
    value
        ? new Date(value).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
        : "-";

const STATUS_STYLE = {
    Listed: "text-green-600 bg-green-50",
    Approved: "text-green-600 bg-green-50",
    Rejected: "text-red-600 bg-red-50",
};

const StatusBadge = ({ status }) => (
    <span
        className={`font-medium px-2.5 py-1 rounded-full text-xs ${
            STATUS_STYLE[status] || "text-amber-700 bg-amber-50"
        }`}
    >
        {status}
    </span>
);

const Detail = ({ label, value }) => (
    <div>
        <p className="text-xs text-gray-400 font-medium">{label}</p>
        <p className="text-sm text-gray-800 whitespace-pre-line break-words">{value || "-"}</p>
    </div>
);

const MySell = () => {
    const [items, setItems] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selected, setSelected] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        const fetchMySell = async () => {
            try {
                setLoading(true);
                setError(null);

                const response = await axiosInstance.get("/my-sell", {
                    params: { page, limit: PAGE_SIZE },
                    signal: controller.signal,
                    timeout: 15000,
                });

                const result = response.data?.data;
                setItems(result?.data || []);
                setTotalPages(result?.totalPages || 1);
            } catch (err) {
                if (err.code === "ERR_CANCELED") return;
                setError(err.response?.data?.message || err.message);
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        };

        fetchMySell();
        return () => controller.abort();
    }, [page]);

    return (
        <div className="flex-1 p-4 md:p-6 lg:p-8 bg-white w-full lg:mt-5">
            {loading ? (
                <div className="border border-gray-100 rounded-2xl min-h-[300px] flex items-center justify-center bg-white">
                    <div className="w-8 h-8 border-4 border-gray-200 border-t-red-700 rounded-full animate-spin" />
                </div>
            ) : error ? (
                <MessageCard name={error} />
            ) : items.length === 0 ? (
                <MessageCard name="You have not submitted any item yet" />
            ) : (
                <>
                    <div className="space-y-4">
                        {items.map((item) => (
                            <button
                                key={item._id}
                                type="button"
                                onClick={() => setSelected(item)}
                                className="w-full flex items-center gap-4 p-4 text-left border border-gray-100 rounded-2xl shadow-sm hover:bg-gray-50 transition-colors"
                            >
                                {item.photos?.[0] ? (
                                    <img src={item.photos[0]} alt={item.categoryName} className="w-20 h-20 rounded-xl object-cover shrink-0" />
                                ) : (
                                    <div className="w-20 h-20 rounded-xl bg-gray-100 shrink-0" />
                                )}
                                <div className="flex-1 min-w-0">
                                    <p className="font-semibold text-gray-900 truncate">{item.categoryName || "-"}</p>
                                    <p className="text-sm text-gray-500 truncate">{item.description || "-"}</p>
                                    <p className="text-xs text-gray-400 mt-1">
                                        {item.sellType} · {formatDate(item.addedDate)}
                                    </p>
                                </div>
                                <StatusBadge status={item.status} />
                            </button>
                        ))}
                    </div>

                    {totalPages > 1 && (
                        <div className="flex items-center justify-center gap-4 mt-6 text-sm">
                            <button
                                type="button"
                                disabled={page === 1}
                                onClick={() => setPage((p) => p - 1)}
                                className="px-4 py-2 border border-gray-200 rounded-lg disabled:opacity-40"
                            >
                                Previous
                            </button>
                            <span className="text-gray-500">Page {page} of {totalPages}</span>
                            <button
                                type="button"
                                disabled={page >= totalPages}
                                onClick={() => setPage((p) => p + 1)}
                                className="px-4 py-2 border border-gray-200 rounded-lg disabled:opacity-40"
                            >
                                Next
                            </button>
                        </div>
                    )}
                </>
            )}

            {selected && (
                <div
                    className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4"
                    onClick={() => setSelected(null)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        className="bg-white rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto p-6"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between gap-4 mb-4">
                            <h3 className="text-lg font-bold text-gray-900">{selected.categoryName || "Item Details"}</h3>
                            <button type="button" aria-label="Close" onClick={() => setSelected(null)} className="p-1 hover:bg-gray-100 rounded-lg">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
                            {selected.photos?.map((photo) => (
                                <a key={photo} href={photo} target="_blank" rel="noopener noreferrer">
                                    <img src={photo} alt="Submitted item" className="w-full h-32 object-cover rounded-xl" />
                                </a>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Detail label="Type" value={selected.sellType} />
                            <Detail label="Status" value={selected.status} />
                            {selected.adminMessage && (
                                <div className="sm:col-span-2">
                                    <Detail label="Message from VSB" value={selected.adminMessage} />
                                </div>
                            )}
                            <Detail label="Submitted on" value={formatDate(selected.addedDate)} />
                            <Detail label="Item located in" value={selected.country} />
                            <Detail label="Acquired from" value={selected.acquiredFrom} />
                            <Detail label="Listing period" value={selected.listingPeriod} />
                            <div className="sm:col-span-2">
                                <Detail label="Description" value={selected.description} />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MySell;
