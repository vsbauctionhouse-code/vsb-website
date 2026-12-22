import React, { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import MessageCard from "../../components/MessageCard";

const TABS = [
    { type: "PURCHASE_HISTORY", label: "Purchase History" },
    { type: "INVOICE_HISTORY", label: "Invoice History" },
];

const formatDate = (value) =>
    value ? new Date(value).toISOString().split("T")[0] : "-";

const formatMoney = (value) =>
    value === undefined || value === null || value === ""
        ? "-"
        : `₹${Number(value).toLocaleString("en-IN")}`;

const PurchaseHistory = () => {
    const [histories, setHistories] = useState([]);
    const [type, setType] = useState("PURCHASE_HISTORY"); // default tab
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [downloadingId, setDownloadingId] = useState(null);

    // type badalte hi API dobara call hogi
    useEffect(() => {
        const controller = new AbortController();

        const fetchhistory = async () => {
            try {
                setLoading(true);
                setError(null);
                setHistories([]); // purane tab ka data na dikhe

                const response = await axiosInstance.get(`/purchase-history-web`, {
                    params: { type },
                    signal: controller.signal,
                    timeout: 15000,
                });

                setHistories(response.data?.data || []);
            } catch (err) {
                if (err.name === "CanceledError" || err.code === "ERR_CANCELED") return;
                setError(err.response?.data?.message || err.message);
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        };

        fetchhistory();
        return () => controller.abort(); // tab switch par purani request cancel
    }, [type]);

    // ---- Purchase History rows ----
    const purchaseRows = histories.map((item) => ({
        id: item.razorpayOrderId,
        productName: item.productName,
        amount: item.price,
        status: item.deliveryType,
        date: formatDate(item.addedDate),
    }));

    // ---- Invoice History rows ----
    const invoiceRows = histories.map((item) => ({
        invoiceNumber: item.invoiceNumber,
        auctionName: item.auctionName,
        productName: item.productName,
        hammerPrice: item.hammerPrice,
        taxAmount: item.taxAmount,
        totalAmount: item.totalAmount,
        invoiceDate: formatDate(item.invoiceDate),
        dueDate: formatDate(item.dueDate),
        invoiceUrl: item.invoiceUrl,
    }));

    const rowsCount = type === "PURCHASE_HISTORY" ? purchaseRows.length : invoiceRows.length;

    // Invoice click par PDF download
    const handleDownload = async (row) => {
        if (!row.invoiceUrl) return;
        const fileName = `${row.invoiceNumber || "invoice"}.pdf`;
        setDownloadingId(row.invoiceNumber);

        try {
            // Blob ke zariye download (cross-domain URL par <a download> kaam nahi karta)
            const res = await fetch(row.invoiceUrl);
            if (!res.ok) throw new Error("Download failed");
            const blob = await res.blob();

            const blobUrl = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = blobUrl;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(blobUrl);
        } catch (err) {
            // CORS ya network issue ho to naye tab mein khol dein
            console.error("Invoice download failed, opening in new tab:", err);
            window.open(row.invoiceUrl, "_blank", "noopener,noreferrer");
        } finally {
            setDownloadingId(null);
        }
    };

    return (
        <div className="flex-1 p-4 md:p-6 lg:p-8 bg-white w-full lg:mt-5">
            {/* Tabs on top */}
            <div className="flex gap-2 mb-6 border-b border-gray-100">
                {TABS.map((tab) => (
                    <button
                        key={tab.type}
                        type="button"
                        onClick={() => setType(tab.type)}
                        className={`px-5 py-3 text-sm font-semibold transition-colors border-b-2 -mb-px ${
                            type === tab.type
                                ? "border-red-700 text-red-700"
                                : "border-transparent text-gray-500 hover:text-gray-800"
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {loading ? (
                // Sirf table ki jagah chhota loader
                <div className="border border-gray-100 rounded-2xl min-h-[300px] flex items-center justify-center bg-white">
                    <div className="w-8 h-8 border-4 border-gray-200 border-t-red-700 rounded-full animate-spin" />
                </div>
            ) : error ? (
                <MessageCard name={error} />
            ) : rowsCount > 0 ? (
                <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm bg-white">
                    <div className="overflow-x-auto max-h-[600px] overflow-y-auto scrollbar-none w-full block">
                        {type === "PURCHASE_HISTORY" ? (
                            <table className="w-full text-left border-collapse min-w-[600px]">
                                <thead className="sticky top-0 z-10">
                                    <tr className="bg-black text-white uppercase text-xs tracking-wider font-semibold">
                                        <th className="py-4 px-6">Order Id</th>
                                        <th className="py-4 px-6">Sku's</th>
                                        <th className="py-4 px-6">Amount</th>
                                        <th className="py-4 px-6">Order Type</th>
                                        <th className="py-4 px-6">Purchase Date</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                                    {purchaseRows.map((row, index) => (
                                        <tr key={row.id || index} className="hover:bg-gray-50 transition-colors">
                                            <td className="py-4 px-6 font-medium text-gray-900">{row.id}</td>
                                            <td className="py-4 px-6 text-gray-500">{row.productName}</td>
                                            <td className="py-4 px-6 font-semibold text-gray-900">{row.amount}</td>
                                            <td className="py-4 px-6">
                                                <span className="text-green-600 font-medium bg-green-50 px-2.5 py-1 rounded-full text-xs">
                                                    {row.status}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6 text-gray-500">{row.date}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <table className="w-full text-left border-collapse min-w-[900px]">
                                <thead className="sticky top-0 z-10">
                                    <tr className="bg-black text-white uppercase text-xs tracking-wider font-semibold">
                                        <th className="py-4 px-6">Invoice No</th>
                                        <th className="py-4 px-6">Auction</th>
                                        <th className="py-4 px-6">Product</th>
                                        <th className="py-4 px-6">Hammer Price</th>
                                        <th className="py-4 px-6">Tax</th>
                                        <th className="py-4 px-6">Total</th>
                                        <th className="py-4 px-6">Invoice Date</th>
                                        <th className="py-4 px-6">Due Date</th>
                                        <th className="py-4 px-6">Invoice</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                                    {invoiceRows.map((row, index) => (
                                        <tr key={row.invoiceNumber || index} className="hover:bg-gray-50 transition-colors">
                                            <td className="py-4 px-6 font-medium text-gray-900">{row.invoiceNumber || "-"}</td>
                                            <td className="py-4 px-6 text-gray-500">{row.auctionName || "-"}</td>
                                            <td className="py-4 px-6 text-gray-500">{row.productName || "-"}</td>
                                            <td className="py-4 px-6 text-gray-700">{formatMoney(row.hammerPrice)}</td>
                                            <td className="py-4 px-6 text-gray-700">{formatMoney(row.taxAmount)}</td>
                                            <td className="py-4 px-6 font-semibold text-gray-900">{formatMoney(row.totalAmount)}</td>
                                            <td className="py-4 px-6 text-gray-500">{row.invoiceDate}</td>
                                            <td className="py-4 px-6 text-gray-500">{row.dueDate}</td>
                                            <td className="py-4 px-6">
                                                {row.invoiceUrl ? (
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDownload(row)}
                                                        disabled={downloadingId === row.invoiceNumber}
                                                        className="text-red-700 font-semibold text-xs underline hover:text-red-800 disabled:opacity-50 disabled:no-underline"
                                                    >
                                                        {downloadingId === row.invoiceNumber ? "Downloading..." : "Download"}
                                                    </button>
                                                ) : (
                                                    <span className="text-gray-300">-</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            ) : (
                <MessageCard name="Details are not available" />
            )}
        </div>
    );
};

export default PurchaseHistory;