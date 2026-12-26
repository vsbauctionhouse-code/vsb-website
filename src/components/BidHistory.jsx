import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

const PREVIEW_COUNT = 5;

const formatDate = (value) => {
    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? ''
        : date.toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
};

const BidList = ({ bids }) => (
    <ul className="divide-y divide-gray-100">
        {bids.map((bid, idx) => (
            <li key={`${bid.bidAmount}-${bid.addedDate}-${idx}`} className="flex items-center gap-3 px-4 py-2">
                <span className={`flex h-6 min-w-6 items-center justify-center rounded-full px-1 text-xs font-semibold ${idx === 0 ? 'bg-black text-white' : 'bg-gray-100 text-gray-600'}`}>
                    {idx + 1}
                </span>
                <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium leading-tight text-[#111]">{bid.userName}</span>
                    <span className="block text-[11px] text-gray-500">{formatDate(bid.addedDate)}</span>
                </span>
                <span className="shrink-0 text-base font-extrabold text-[#111]">
                    ₹{Number(bid.bidAmount).toLocaleString('en-IN')}
                </span>
            </li>
        ))}
    </ul>
);

// Panel from the right side with every bid
const BidHistoryPanel = ({ history, onClose }) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setVisible(true), 20); // lets the slide-in animation run
        const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden'; // the page behind must not scroll
        window.addEventListener('keydown', handleKey);
        return () => {
            clearTimeout(timer);
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKey);
        };
    }, [onClose]);

    return createPortal(
        <div className="fixed inset-0 z-[9999]">
            <div
                data-testid="bid-panel-backdrop"
                onClick={onClose}
                className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0'}`}
            />
            <div
                role="dialog"
                aria-modal="true"
                aria-label="Bid History"
                className={`absolute right-0 top-0 flex h-full w-[88%] max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ${visible ? 'translate-x-0' : 'translate-x-full'}`}
            >
                <div className="flex items-center justify-between border-b border-gray-200 px-4 py-4">
                    <h3 className="text-lg font-bold text-[#111]">Bid History ({history.length})</h3>
                    <button type="button" autoFocus onClick={onClose} aria-label="Close" className="rounded-full p-2 hover:bg-gray-100">
                        <X size={20} />
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto overscroll-contain">
                    <BidList bids={history} />
                </div>
            </div>
        </div>,
        document.body
    );
};

// Shows the 5 highest bids; "View more" opens the side panel with all of them.
// history: null while loading, then an array (highest bid first).
const BidHistory = ({ history, failed, isLoggedIn, onLogin, onRetry }) => {
    const [panelOpen, setPanelOpen] = useState(false);
    const closePanel = useCallback(() => setPanelOpen(false), []);

    const renderContent = () => {
        if (!isLoggedIn) {
            return (
                <button type="button" onClick={onLogin} className="px-4 py-3 text-sm font-semibold underline underline-offset-4">
                    Login to see the bid history
                </button>
            );
        }
        if (!history) {
            return failed ? (
                <button type="button" onClick={onRetry} className="px-4 py-3 text-sm font-semibold underline underline-offset-4">
                    Could not load the bids. Click to try again.
                </button>
            ) : (
                <p className="px-4 py-3 text-sm text-gray-400">Loading bids...</p>
            );
        }
        if (history.length === 0) {
            return <p className="px-4 py-3 text-sm text-gray-500">No bids were placed.</p>;
        }
        return <BidList bids={history.slice(0, PREVIEW_COUNT)} />;
    };

    const hasMore = isLoggedIn && history?.length > PREVIEW_COUNT;

    return (
        <section className="mt-8 overflow-hidden rounded-xl border border-gray-200">
            <div className="flex items-center justify-between bg-[#FFDDD7] px-4 py-2.5">
                <h3 className="text-[15px] font-bold text-[#111]">Bid History</h3>
                {hasMore && (
                    <button type="button" onClick={() => setPanelOpen(true)} className="text-sm font-bold underline underline-offset-4">
                        View more ({history.length})
                    </button>
                )}
            </div>
            {renderContent()}
            {panelOpen && isLoggedIn && history && <BidHistoryPanel history={history} onClose={closePanel} />}
        </section>
    );
};

export default BidHistory;
