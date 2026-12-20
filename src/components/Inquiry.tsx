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
            <p className="eyebrow mb-2 text-[#795521]">Trade partnerships</p>
            <h2 id="modal-title" className="mb-3 pr-8 font-display text-3xl">
                Wholesale inquiry
            </h2>
            <p className="mb-5 text-sm leading-relaxed text-moss">
                Prepare a draft to share with your supplier contact. Nothing is sent or stored by
                this site.
            </p>
            {draft ? (
                <div className="grid gap-4">
                    <textarea
                        aria-label="Wholesale inquiry draft"
                        readOnly
                        value={draft}
                        className="min-h-48 w-full rounded border border-[#a6a393] bg-white p-3 text-sm"
                    />
                    <div className="flex flex-wrap gap-2">
                        <button
                            className="button bg-forest text-white hover:bg-[#364b33]"
                            onClick={copyDraft}
                        >
                            Copy draft
                        </button>
                        <a
                            className="button border border-forest hover:bg-forest/10"
                            href={`data:text/plain;charset=utf-8,${encodeURIComponent(draft)}`}
                            download="wholesale-inquiry.txt"
                        >
                            Download draft
                        </a>
                        <button
                            className="button hover:bg-forest/10"
                            onClick={() => {
                                setDraft("");
                                setStatus("");
                            }}
                        >
                            Start over
                        </button>
                    </div>
                    <p className="text-sm" role="status">
                        {status}
                    </p>
                </div>
            ) : (
                <form onSubmit={createDraft} className="grid gap-4">
                    <div className="grid gap-4 sm:grid-cols-2">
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
                        Order requirements <span className="sr-only">(optional)</span>
                        <textarea
                            name="needs"
                            rows={3}
                            placeholder="Target market, volume, pack format…"
                        />
                    </label>
                    <button className="button justify-self-start bg-forest text-white hover:bg-[#364b33]">
                        Create inquiry draft <Icon name="arrow" />
                    </button>
                </form>
            )}
        </>
    );
}
