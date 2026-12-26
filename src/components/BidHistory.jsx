import { useState } from 'react';

const PREVIEW_COUNT = 5;

const formatDate = (value) => {
    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? ''
        : date.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
};

// Shows the 5 highest bids; "View more" opens the full list.
// history: null while loading, then an array (highest bid first).
const BidHistory = ({ history, failed, isLoggedIn, onLogin, onRetry }) => {
    const [showAll, setShowAll] = useState(false);

    const renderContent = () => {
        if (!isLoggedIn) {
            return (
                <button type="button" onClick={onLogin} className="text-sm font-semibold underline underline-offset-4">
                    Login to see the bid history
                </button>
            );
        }
        if (!history) {
            return failed ? (
                <button type="button" onClick={onRetry} className="text-sm font-semibold underline underline-offset-4">
                    Could not load the bids. Click to try again.
                </button>
            ) : (
                <p className="text-sm text-gray-400">Loading bids...</p>
            );
        }
        if (history.length === 0) {
            return <p className="text-sm text-gray-500">No bids were placed.</p>;
        }

        return (
            <>
                <ul className={`space-y-1 ${showAll ? 'max-h-[480px] overflow-y-auto' : ''}`}>
                    {(showAll ? history : history.slice(0, PREVIEW_COUNT)).map((bid, idx) => (
                        <li
                            key={`${bid.bidAmount}-${bid.addedDate}-${idx}`}
                            className="flex items-center gap-3 rounded-xl bg-[#F5F5F5] px-3 py-1.5"
                        >
                            <span className="flex h-8 min-w-8 items-center justify-center rounded-full bg-black px-1 text-sm font-semibold text-white">
                                {idx + 1}
                            </span>
                            <span className="min-w-0 flex-1 truncate text-sm text-gray-600">Bid by {bid.userName}</span>
                            <span className="shrink-0 text-right">
                                <span className="block text-lg font-extrabold leading-tight text-[#111]">
                                    ₹{Number(bid.bidAmount).toLocaleString('en-IN')}
                                </span>
                                <span className="block text-[11px] text-gray-500">{formatDate(bid.addedDate)}</span>
                            </span>
                        </li>
                    ))}
                </ul>
                {history.length > PREVIEW_COUNT && (
                    <button
                        type="button"
                        onClick={() => setShowAll((prev) => !prev)}
                        className="mt-3 text-sm font-bold underline underline-offset-4"
                    >
                        {showAll ? 'View less' : `View more (${history.length})`}
                    </button>
                )}
            </>
        );
    };

    return (
        <section className="mb-12 max-w-3xl px-2">
            <h3 className="mb-4 text-lg font-bold text-[#111]">Bid History</h3>
            {renderContent()}
        </section>
    );
};

export default BidHistory;
