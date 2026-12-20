import { useEffect, useRef, type ReactNode } from "react";
import { Icon } from "../icons";

type ModalProps = {
    children: ReactNode;
    onClose: () => void;
};

export function Modal({ children, onClose }: ModalProps) {
    const ref = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = ref.current;
        dialog?.showModal();
        return () => dialog?.close();
    }, []);

    return (
        <dialog
            ref={ref}
            aria-labelledby="modal-title"
            onCancel={onClose}
            onClick={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
            className="m-auto max-h-[90dvh] w-[min(92%,540px)] overflow-auto rounded-lg bg-paper p-0 text-forest shadow-2xl backdrop:bg-[#162317]/70"
        >
            <div className="relative p-6 sm:p-8">
                <button
                    type="button"
                    aria-label="Close dialog"
                    onClick={onClose}
                    className="absolute top-3 right-3 grid size-11 place-items-center rounded-full hover:bg-forest/10"
                >
                    <Icon name="close" />
                </button>
                {children}
            </div>
        </dialog>
    );
}
