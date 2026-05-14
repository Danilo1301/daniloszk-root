import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";

interface Props
{
    show: boolean;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    confirmVariant?: string;
    onConfirm: () => void;
    onClose: () => void;
}

export default function ConfirmModal(
{
    show,
    title,
    message,
    confirmText = "Confirmar",
    cancelText = "Cancelar",
    confirmVariant = "primary",
    onConfirm,
    onClose
}: Props)
{
    return (
        <Modal
            show={show}
            onHide={onClose}
            centered
        >
            <Modal.Header closeButton>

                <Modal.Title>
                    {title}
                </Modal.Title>

            </Modal.Header>

            <Modal.Body>
                {message}
            </Modal.Body>

            <Modal.Footer>

                <Button
                    variant="secondary"
                    onClick={onClose}
                >
                    {cancelText}
                </Button>

                <Button
                    variant={confirmVariant}
                    onClick={onConfirm}
                >
                    {confirmText}
                </Button>

            </Modal.Footer>

        </Modal>
    );
}