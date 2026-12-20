import { useState, type FormEvent } from "react";
import { brand, products } from "../constants";
import { Icon } from "../icons";

type InquiryProps = {
    product: string;
};

export function Inquiry({ product }: InquiryProps) {
    const [draft, setDraft] = useState("");
    const [status, setStatus] = useState("");

    function createDraft(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setStatus("");
        setDraft(
            `Trade inquiry — ${brand}\n\nName: ${data.get("name")}\nBusiness: ${data.get("business")}\nEmail: ${data.get("email")}\nProduct range: ${data.get("product")}\n\nRequirements:\n${data.get("needs") || "Please share available formats, pack sizes, minimum order quantities and pricing."}`,
        );
    }

    async function copyDraft() {
        try {
            await navigator.clipboard.writeText(draft);
            setStatus("Draft copied.");
        } catch {
            setStatus("Copy isn't available here. You can download or select the draft instead.");
        }
    }

    return (
        <>
            <p className="eyebrow inquiry__eyebrow">Trade partnerships</p>
            <h2 id="modal-title" className="inquiry__title">
                Wholesale inquiry
            </h2>
            <p className="inquiry__intro">
                Prepare a draft to share with your supplier contact. Nothing is sent or stored by
                this site.
            </p>
            {draft ? (
                <div className="inquiry__draft">
                    <textarea
                        aria-label="Wholesale inquiry draft"
                        readOnly
                        value={draft}
                        className="inquiry__draft-text"
                    />
                    <div className="inquiry__actions">
                        <button className="button button--primary" onClick={copyDraft}>
                            Copy draft
                        </button>
                        <a
                            className="button button--outline"
                            href={`data:text/plain;charset=utf-8,${encodeURIComponent(draft)}`}
                            download="wholesale-inquiry.txt"
                        >
                            Download draft
                        </a>
                        <button
                            className="button button--quiet"
                            onClick={() => {
                                setDraft("");
                                setStatus("");
                            }}
                        >
                            Start over
                        </button>
                    </div>
                    <p className="inquiry__status" role="status">
                        {status}
                    </p>
                </div>
            ) : (
                <form onSubmit={createDraft} className="inquiry__form">
                    <div className="inquiry__name-row">
                        <label className="field">
                            Name
                            <input name="name" autoComplete="name" required />
                        </label>
                        <label className="field">
                            Business
                            <input name="business" autoComplete="organization" required />
                        </label>
                    </div>
                    <label className="field">
                        Work email
                        <input name="email" type="email" autoComplete="email" required />
                    </label>
                    <label className="field">
                        Product range
                        <select name="product" defaultValue={product || "Several ranges"}>
                            <option>Several ranges</option>
                            {products.map((item) => (
                                <option key={item.name}>{item.name}</option>
                            ))}
                        </select>
                    </label>
                    <label className="field">
                        Order requirements <span className="visually-hidden">(optional)</span>
                        <textarea
                            name="needs"
                            rows={3}
                            placeholder="Target market, volume, pack format…"
                        />
                    </label>
                    <button className="button button--primary inquiry__submit">
                        Create inquiry draft <Icon name="arrow" />
                    </button>
                </form>
            )}
        </>
    );
}
