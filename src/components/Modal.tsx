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
            className="modal"
        >
            <div className="modal__content">
                <button
                    type="button"
                    aria-label="Close dialog"
                    onClick={onClose}
                    className="modal__close"
                >
                    <Icon name="close" />
                </button>
                {children}
            </div>
        </dialog>
    );
}
